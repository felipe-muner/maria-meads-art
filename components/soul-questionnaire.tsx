"use client";

import { useEffect, useMemo, useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Check, Clock, Copy, Lock, MessageCircle, PenLine, Sparkles } from "lucide-react";
import { ARTIST, SOUL_PORTRAIT_KINDS, SOUL_PORTRAITS, type Choice, type SoulPortraitForm, type SoulPortraitKind, type SoulQuestion } from "@/content/site";
import { whatsappLink } from "./whatsapp";

interface Answer {
  text: string;
  picks: string[];
}

interface Saved {
  name: string;
  /** For a gift: who the portrait is for. */
  recipient?: string;
  answers: Answer[];
}

type Stage =
  | { kind: "intro" }
  | { kind: "question"; index: number; fromReview: boolean }
  | { kind: "review" }
  | { kind: "sent" };

/** Answers are kept on the visitor's own device only, so nothing is lost if they close the page. One store per page. */
const storageKey = (kind: SoulPortraitKind) => (kind === "self" ? "maria-meads-soul-portrait-v1" : `maria-meads-soul-portrait-${kind}-v1`);

/** One colour per question: the painting behind the questions fills in as they are answered. */
const COLOURS = ["#e9b44c", "#f08a3c", "#ef6f8b", "#e86a9a", "#c2459a", "#9b6ff2", "#6a73ea", "#2f86c9", "#42c8c0", "#2fa36b"];
const BLOBS = [
  { x: 10, y: 14, size: 34, r: -18 },
  { x: 86, y: 10, size: 30, r: 24 },
  { x: 94, y: 48, size: 36, r: -8 },
  { x: 76, y: 90, size: 34, r: 30 },
  { x: 30, y: 96, size: 38, r: -26 },
  { x: 2, y: 62, size: 32, r: 12 },
  { x: 52, y: 0, size: 26, r: 40 },
  { x: 24, y: 40, size: 22, r: -34 },
  { x: 66, y: 60, size: 20, r: 16 },
  { x: 48, y: 78, size: 26, r: -12 },
];

const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;
const SPECTRUM = "bg-[linear-gradient(90deg,#e9b44c,#ef6f8b,#9b6ff2,#42c8c0)]";
const GOLD_BUTTON =
  "inline-flex h-14 items-center justify-center gap-3 rounded-full bg-[#e9b44c] px-7 text-base font-semibold text-[#120d14] transition-colors hover:bg-[#f3ead9] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#e9b44c]";
const GHOST_BUTTON =
  "inline-flex h-14 items-center justify-center gap-2 rounded-full border border-white/15 px-6 text-base text-white/80 transition-colors hover:border-[#e9b44c] hover:text-[#e9b44c]";

const colourOf = (i: number) => COLOURS[i % COLOURS.length];
const pad = (n: number) => String(n).padStart(2, "0");
const emptyAnswers = (count: number): Answer[] => Array.from({ length: count }, () => ({ text: "", picks: [] }));
/** How the page addresses them: the first name, or both names for a couple ("Anna & Tom"). */
const shortName = (kind: SoulPortraitKind, name: string) => (kind === "couple" ? name.trim() : (name.trim().split(/\s+/)[0] ?? ""));
const isAnswered = (a: Answer) => a.text.trim() !== "" || a.picks.length > 0;

const isAnswer = (v: unknown): v is Answer =>
  typeof v === "object" &&
  v !== null &&
  "text" in v &&
  typeof v.text === "string" &&
  "picks" in v &&
  Array.isArray(v.picks) &&
  v.picks.every((p: unknown) => typeof p === "string");

const isSaved = (v: unknown): v is Saved =>
  typeof v === "object" &&
  v !== null &&
  "name" in v &&
  typeof v.name === "string" &&
  (!("recipient" in v) || typeof v.recipient === "string") &&
  "answers" in v &&
  Array.isArray(v.answers) &&
  v.answers.every(isAnswer);

function readSaved(kind: SoulPortraitKind, count: number): Saved | null {
  try {
    const raw = window.localStorage.getItem(storageKey(kind));
    if (!raw) return null;
    const data: unknown = JSON.parse(raw);
    if (!isSaved(data)) return null;
    // Questions may have been added or removed since: line the answers up with today's list.
    return {
      name: data.name,
      recipient: data.recipient ?? "",
      answers: Array.from({ length: count }, (_, i) => data.answers[i] ?? { text: "", picks: [] }),
    };
  } catch {
    return null;
  }
}

/** The WhatsApp message Maria receives. *Stars* make WhatsApp show a line in bold. */
function compose(form: SoulPortraitForm, name: string, recipient: string, answers: Answer[]): string {
  const parts = form.questions.map((q, i) => {
    const a = answers[i];
    const body = [a.picks.join(", "), a.text.trim()].filter(Boolean).join("\n") || "—";
    return `*${i + 1}. ${q.short}*\n${body}`;
  });
  return [form.opening(name.trim(), recipient.trim()), ...parts].join("\n\n");
}

/** The soul portrait questions: for yourself, as a gift, or for a couple. */
export function SoulQuestionnaire({ kind }: { kind: SoulPortraitKind }) {
  const form = SOUL_PORTRAITS[kind];
  const questions = form.questions;
  const total = questions.length;
  const [name, setName] = useState("");
  const [recipient, setRecipient] = useState("");
  const [invited, setInvited] = useState("");
  /** Who the intro greets: the name from the link, or from a visit before. Fixed while they type. */
  const [greeting, setGreeting] = useState("");
  const [answers, setAnswers] = useState<Answer[]>(() => emptyAnswers(total));
  const [stage, setStage] = useState<Stage>({ kind: "intro" });
  const [loaded, setLoaded] = useState(false);
  const [copied, setCopied] = useState(false);

  // Bring back saved answers, and the name from a personal link (?for=Anna).
  useEffect(() => {
    const fromLink = (new URLSearchParams(window.location.search).get("for") ?? "").trim().slice(0, 40);
    const saved = readSaved(kind, total);
    setInvited(fromLink);
    setGreeting(fromLink || shortName(kind, saved?.name ?? ""));
    if (saved) {
      setName(saved.name || fromLink);
      setRecipient(saved.recipient ?? "");
      setAnswers(saved.answers);
    } else {
      setName(fromLink);
    }
    setLoaded(true);
  }, [kind, total]);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(storageKey(kind), JSON.stringify({ name, recipient, answers } satisfies Saved));
    } catch {
      // Private browsing can refuse storage: the page still works, it just won't remember.
    }
  }, [loaded, kind, name, recipient, answers]);

  useEffect(() => {
    window.scrollTo({ top: 0 });
  }, [stage]);

  const answeredCount = answers.filter(isAnswered).length;
  const message = useMemo(() => compose(form, name, recipient, answers), [form, name, recipient, answers]);
  const firstName = shortName(kind, name);

  const go = (index: number, fromReview = false) => setStage({ kind: "question", index, fromReview });
  const firstOpen = () => {
    const i = answers.findIndex((a) => !isAnswered(a));
    return i === -1 ? 0 : i;
  };
  const update = (index: number, next: Partial<Answer>) =>
    setAnswers((all) => all.map((a, i) => (i === index ? { ...a, ...next } : a)));
  const startAgain = () => {
    setAnswers(emptyAnswers(total));
    setName(invited);
    setRecipient("");
    setGreeting(invited);
    setCopied(false);
    setStage({ kind: "intro" });
  };
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const active = stage.kind === "question" ? stage.index : null;

  return (
    <div className="relative isolate min-h-dvh overflow-x-clip bg-[#120d14] font-sans text-[#f3ead9] antialiased">
      <Painting answers={answers} active={active} />
      <div aria-hidden className="pointer-events-none fixed inset-0 z-[45] opacity-[0.07] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />

      <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#120d14]/70 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-5 sm:px-8">
          <a href="/" className="flex items-center gap-3">
            <Image src="/brand/logo.png" alt="" width={512} height={512} priority className="size-10 shrink-0" />
            <span className="font-display whitespace-nowrap text-xl leading-none tracking-wide">{ARTIST.name}</span>
          </a>
          {stage.kind === "question" ? (
            <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-white/55">
              {pad(stage.index + 1)} / {pad(total)}
            </span>
          ) : (
            <span className="hidden font-mono text-[10.5px] uppercase tracking-[0.22em] text-[#e9b44c] sm:inline">{form.label}</span>
          )}
        </div>
        {stage.kind !== "intro" && stage.kind !== "sent" && (
          <Progress answers={answers} active={active} onJump={(i) => go(i, stage.kind === "review" || (stage.kind === "question" && stage.fromReview))} />
        )}
      </header>

      <main className="mx-auto max-w-5xl px-5 sm:px-8">
        {stage.kind === "intro" && (
          <Intro
            key="intro"
            kind={kind}
            greeting={greeting}
            name={name}
            onName={setName}
            recipient={recipient}
            onRecipient={setRecipient}
            answeredCount={answeredCount}
            onBegin={() => go(answeredCount > 0 ? firstOpen() : 0)}
            onStartAgain={startAgain}
          />
        )}

        {stage.kind === "question" && (
          <Question
            key={stage.index}
            question={questions[stage.index]}
            index={stage.index}
            total={total}
            answer={answers[stage.index]}
            fromReview={stage.fromReview}
            onChange={(next) => update(stage.index, next)}
            onBack={() => (stage.index === 0 ? setStage({ kind: "intro" }) : go(stage.index - 1, stage.fromReview))}
            onNext={() =>
              stage.fromReview || stage.index === total - 1 ? setStage({ kind: "review" }) : go(stage.index + 1)
            }
          />
        )}

        {stage.kind === "review" && (
          <Review
            key="review"
            heading={form.story(firstName, recipient.trim())}
            questions={questions}
            answers={answers}
            link={whatsappLink(message)}
            onEdit={(i) => go(i, true)}
            onSent={() => {
              setCopied(false);
              setStage({ kind: "sent" });
            }}
          />
        )}

        {stage.kind === "sent" && (
          <Sent
            key="sent"
            firstName={firstName}
            link={whatsappLink(message)}
            copied={copied}
            onCopy={copy}
            onReview={() => setStage({ kind: "review" })}
            onClear={startAgain}
          />
        )}
      </main>
    </div>
  );
}

/** Soft daubs of colour behind the page, one per question, that bloom once it is answered. */
function Painting({ answers, active }: { answers: Answer[]; active: number | null }) {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      {answers.map((a, i) => {
        const b = BLOBS[i % BLOBS.length];
        const done = isAnswered(a);
        return (
          <span
            key={i}
            className="absolute rounded-[48%_52%_45%_55%/55%_45%_55%_45%] blur-3xl transition-all duration-[1600ms] ease-out motion-reduce:transition-none"
            style={{
              left: `${b.x}%`,
              top: `${b.y}%`,
              width: `${b.size}vmax`,
              height: `${b.size * 0.78}vmax`,
              background: colourOf(i),
              opacity: done ? 0.3 : i === active ? 0.14 : 0,
              transform: `translate(-50%, -50%) rotate(${b.r}deg) scale(${done ? 1 : 0.55})`,
            }}
          />
        );
      })}
    </div>
  );
}

/** A row of daubs: filled once answered, ringed where you are. Tap one to go there. */
function Progress({ answers, active, onJump }: { answers: Answer[]; active: number | null; onJump: (i: number) => void }) {
  return (
    <nav aria-label="Questions" className="mx-auto flex max-w-5xl items-center gap-2 px-5 pb-3 sm:gap-2.5 sm:px-8">
      {answers.map((a, i) => (
        <button
          key={i}
          type="button"
          onClick={() => onJump(i)}
          aria-label={`Question ${i + 1}${isAnswered(a) ? ", answered" : ""}`}
          aria-current={i === active ? "step" : undefined}
          className={`h-2 flex-1 rounded-full transition-all duration-500 ${i === active ? "ring-2 ring-[#f3ead9]/70 ring-offset-2 ring-offset-[#120d14]" : ""}`}
          style={{ background: isAnswered(a) ? colourOf(i) : "rgba(255,255,255,0.12)" }}
        />
      ))}
    </nav>
  );
}

const FIELD =
  "min-h-14 w-full rounded-xl border border-white/12 bg-[#0d0a10]/80 px-4 text-[16px] text-[#f3ead9] transition-colors placeholder:text-white/30 hover:border-white/25 focus:border-[#e9b44c] focus:outline-none";

function Intro({
  kind,
  greeting,
  name,
  onName,
  recipient,
  onRecipient,
  answeredCount,
  onBegin,
  onStartAgain,
}: {
  kind: SoulPortraitKind;
  greeting: string;
  name: string;
  onName: (name: string) => void;
  recipient: string;
  onRecipient: (recipient: string) => void;
  answeredCount: number;
  onBegin: () => void;
  onStartAgain: () => void;
}) {
  const form = SOUL_PORTRAITS[kind];
  const total = form.questions.length;
  const resuming = answeredCount > 0;
  const others = SOUL_PORTRAIT_KINDS.filter((k) => k !== kind);
  return (
    <section className="soul-rise grid gap-10 py-10 sm:py-16 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-center lg:gap-16">
      <div>
        <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-[#e9b44c]">
          <span className="h-px w-8 bg-[#e9b44c]" />
          {greeting ? `For ${greeting}` : form.label}
        </p>
        <h1 className="font-display mt-6 text-[2.9rem] leading-[0.98] sm:text-6xl lg:text-[4.4rem]">
          {resuming ? `Welcome back${greeting ? `, ${greeting}` : ""},` : greeting ? `Hello ${greeting},` : "Hello,"}
          <br />
          <span className="bg-[linear-gradient(90deg,#e9b44c,#ef6f8b_45%,#9b6ff2_75%,#42c8c0)] bg-clip-text text-transparent">
            {resuming ? form.welcomeBack : form.invite}
          </span>
        </h1>
        <div className="mt-7 grid max-w-[34rem] gap-4 text-[17px] leading-relaxed text-white/65">
          {form.intro.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
        <ul className="mt-8 grid gap-3 text-[15px] text-white/70">
          <li className="flex items-center gap-3">
            <Clock className="size-4 shrink-0 text-[#e9b44c]" /> About 15 minutes, in your own time
          </li>
          <li className="flex items-center gap-3">
            <PenLine className="size-4 shrink-0 text-[#e9b44c]" /> Saved on this device as you go, so you can come back later
          </li>
          <li className="flex items-center gap-3">
            <Lock className="size-4 shrink-0 text-[#e9b44c]" /> Your answers go only to me, on WhatsApp
          </li>
        </ul>

        <form
          className="mt-10 grid max-w-md gap-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (name.trim()) onBegin();
          }}
        >
          <label className="grid gap-2">
            <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/50">{form.nameLabel}</span>
            <input
              value={name}
              onChange={(e) => onName(e.target.value)}
              required
              autoComplete={kind === "couple" ? "off" : "name"}
              placeholder={form.namePlaceholder}
              className={FIELD}
            />
          </label>
          {form.recipient && (
            <label className="grid gap-2">
              <span className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/50">{form.recipient.label}</span>
              <input
                value={recipient}
                onChange={(e) => onRecipient(e.target.value)}
                autoComplete="off"
                placeholder={form.recipient.placeholder}
                className={FIELD}
              />
            </label>
          )}
          <div className="flex flex-wrap items-center gap-3">
            <button type="submit" disabled={!name.trim()} className={`group ${GOLD_BUTTON}`}>
              {resuming ? `Continue · ${answeredCount} of ${total} answered` : "Begin"}
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
            </button>
            {resuming && (
              <button type="button" onClick={onStartAgain} className="px-3 py-2 text-sm text-white/50 underline-offset-4 hover:text-[#e9b44c] hover:underline">
                Start again
              </button>
            )}
          </div>
        </form>

        <p className="mt-10 max-w-md border-t border-white/10 pt-5 text-sm leading-relaxed text-white/45">
          Looking for a different portrait?{" "}
          {others.map((k, i) => (
            <span key={k}>
              {i > 0 && " or "}
              <a href={SOUL_PORTRAITS[k].path} className="text-white/70 underline underline-offset-4 hover:text-[#e9b44c]">
                {SOUL_PORTRAITS[k].label.toLowerCase()}
              </a>
            </span>
          ))}
          .
        </p>
      </div>

      <figure className={`relative mx-auto w-full lg:max-w-none ${form.image.width > form.image.height ? "max-w-xl" : "max-w-sm"}`}>
        <div className="relative overflow-hidden rounded-2xl shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)]" style={{ aspectRatio: `${form.image.width} / ${form.image.height}` }}>
          <Image src={form.image.src} alt={form.image.alt} fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" priority />
        </div>
        <figcaption className="mt-4 font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/40">{form.image.caption}</figcaption>
      </figure>
    </section>
  );
}

function Question({
  question: q,
  index,
  total,
  answer,
  fromReview,
  onChange,
  onBack,
  onNext,
}: {
  question: SoulQuestion;
  index: number;
  total: number;
  answer: Answer;
  fromReview: boolean;
  onChange: (next: Partial<Answer>) => void;
  onBack: () => void;
  onNext: () => void;
}) {
  const field = useRef<HTMLTextAreaElement>(null);
  const done = isAnswered(answer);
  const last = index === total - 1;

  // With a mouse and keyboard, put the cursor straight in the answer. On phones, leave the keyboard closed.
  useEffect(() => {
    if (window.matchMedia("(pointer: fine)").matches) field.current?.focus({ preventScroll: true });
  }, []);

  const toggle = (label: string) =>
    onChange({ picks: answer.picks.includes(label) ? answer.picks.filter((p) => p !== label) : [...answer.picks, label] });

  const onKey = (e: KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      onNext();
    }
  };

  return (
    <section className="soul-rise flex min-h-[calc(100dvh-5.5rem)] flex-col py-8 sm:py-14">
      <div className="mx-auto w-full max-w-3xl flex-1">
        <p className="font-mono text-[11px] uppercase tracking-[0.24em]" style={{ color: colourOf(index) }}>
          Question {pad(index + 1)}
        </p>
        <h2 className="font-display mt-4 text-balance text-[2rem] leading-[1.08] sm:text-5xl sm:leading-[1.04]">{q.question}</h2>

        {q.choices && <Choices choices={q.choices} picked={answer.picks} onToggle={toggle} />}

        <label className="mt-8 block">
          <span className="sr-only">Your answer</span>
          <textarea
            ref={field}
            value={answer.text}
            onChange={(e) => onChange({ text: e.target.value })}
            onKeyDown={onKey}
            rows={6}
            placeholder={q.choices ? "Tap any that speak to you, and add your own words…" : "Write freely…"}
            className="w-full resize-y rounded-2xl border border-white/12 bg-[#0d0a10]/70 p-5 text-[17px] leading-relaxed text-[#f3ead9] backdrop-blur-sm transition-colors placeholder:text-white/30 hover:border-white/25 focus:border-[#e9b44c] focus:outline-none"
          />
        </label>
        <p className="mt-3 hidden font-mono text-[10.5px] uppercase tracking-[0.18em] text-white/35 sm:block">
          ⌘ / Ctrl + Enter to continue
        </p>
      </div>

      <div className="sticky bottom-0 -mx-5 mt-8 border-t border-white/[0.07] bg-[#120d14]/80 px-5 pb-[max(1rem,env(safe-area-inset-bottom))] pt-4 backdrop-blur-md sm:static sm:mx-auto sm:w-full sm:max-w-3xl sm:border-0 sm:bg-transparent sm:p-0 sm:backdrop-blur-none">
        <div className="flex items-center justify-between gap-3">
          <button type="button" onClick={onBack} className={GHOST_BUTTON} aria-label="Back">
            <ArrowLeft className="size-5" />
            <span className="hidden sm:inline">Back</span>
          </button>
          <button type="button" onClick={onNext} className={`group ${done ? GOLD_BUTTON : GHOST_BUTTON}`}>
            {fromReview ? "Back to my answers" : last ? "Read it through" : done ? "Next" : "Skip for now"}
            <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </section>
  );
}

function Choices({ choices, picked, onToggle }: { choices: readonly Choice[]; picked: string[]; onToggle: (label: string) => void }) {
  return (
    <div className="mt-8 flex flex-wrap gap-2">
      {choices.map((c) => {
        const on = picked.includes(c.label);
        return (
          <button
            key={c.label}
            type="button"
            onClick={() => onToggle(c.label)}
            aria-pressed={on}
            className={`inline-flex h-10 items-center gap-2 rounded-full border px-4 text-[14px] transition-all ${
              on ? "border-[#e9b44c] bg-[#e9b44c]/15 text-[#f0c76d]" : "border-white/12 bg-[#0d0a10]/50 text-white/70 hover:border-white/30"
            }`}
          >
            {c.colour && (
              <span
                aria-hidden
                className={`size-4 rounded-[48%_52%_45%_55%/55%_45%_55%_45%] ring-1 ring-white/20 transition-transform ${on ? "scale-125" : ""}`}
                style={{ background: c.colour }}
              />
            )}
            {c.label}
            {on && !c.colour && <Check className="size-3.5" />}
          </button>
        );
      })}
    </div>
  );
}

function Review({
  heading,
  questions,
  answers,
  link,
  onEdit,
  onSent,
}: {
  heading: string;
  questions: readonly SoulQuestion[];
  answers: Answer[];
  link: string;
  onEdit: (i: number) => void;
  onSent: () => void;
}) {
  const open = answers.filter((a) => !isAnswered(a)).length;
  return (
    <section className="soul-rise mx-auto max-w-3xl py-10 sm:py-16">
      <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-[#e9b44c]">
        <span className="h-px w-8 bg-[#e9b44c]" />
        Read it through
      </p>
      <h2 className="font-display mt-5 text-[2.6rem] leading-[1] sm:text-6xl">{heading}</h2>
      <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-white/65">
        Change anything you like. When it feels right, send it to me: WhatsApp opens with your answers already written, and you just press
        send.
      </p>

      <ol className="mt-10 grid gap-3">
        {questions.map((q, i) => {
          const a = answers[i];
          const done = isAnswered(a);
          return (
            <li key={q.question} className="rounded-2xl border border-white/10 bg-[#1a131e]/80 p-5 backdrop-blur-sm sm:p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <p className="font-mono text-[10.5px] uppercase tracking-[0.2em]" style={{ color: colourOf(i) }}>
                    {pad(i + 1)} · {q.short}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/45">{q.question}</p>
                </div>
                <button
                  type="button"
                  onClick={() => onEdit(i)}
                  className="shrink-0 rounded-full border border-white/15 px-3.5 py-1.5 text-[13px] text-white/75 transition-colors hover:border-[#e9b44c] hover:text-[#e9b44c]"
                >
                  {done ? "Edit" : "Answer"}
                </button>
              </div>
              {done ? (
                <div className="mt-4 grid gap-3">
                  {a.picks.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {a.picks.map((p) => (
                        <span key={p} className="rounded-full bg-white/[0.07] px-3 py-1 text-[13px] text-white/80">
                          {p}
                        </span>
                      ))}
                    </div>
                  )}
                  {a.text.trim() && <p className="whitespace-pre-line text-[16px] leading-relaxed text-[#f3ead9]/90">{a.text.trim()}</p>}
                </div>
              ) : (
                <p className="mt-4 text-[15px] italic text-white/35">Not answered yet</p>
              )}
            </li>
          );
        })}
      </ol>

      <div className="mt-10 grid gap-4 rounded-2xl border border-white/10 bg-[#120d14]/80 p-6 backdrop-blur-md sm:p-8">
        {open > 0 && (
          <p className="text-[15px] leading-relaxed text-white/60">
            {open === 1 ? "One question is" : `${open} questions are`} still empty. That's fine, or go back and add a few words.
          </p>
        )}
        <a href={link} target="_blank" rel="noopener noreferrer" onClick={onSent} className={`group ${GOLD_BUTTON} w-full sm:w-auto sm:justify-self-start`}>
          <MessageCircle className="size-5" />
          Send to {ARTIST.name.split(" ")[0]} on WhatsApp
          <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
        </a>
        <p className="text-[13px] text-white/40">Opens WhatsApp with your answers ready. Nothing is sent until you press send there.</p>
      </div>
    </section>
  );
}

function Sent({
  firstName,
  link,
  copied,
  onCopy,
  onReview,
  onClear,
}: {
  firstName: string;
  link: string;
  copied: boolean;
  onCopy: () => void;
  onReview: () => void;
  onClear: () => void;
}) {
  return (
    <section className="soul-rise mx-auto flex min-h-[calc(100dvh-4rem)] max-w-2xl flex-col justify-center py-12">
      <span className={`grid size-14 place-items-center rounded-[48%_52%_45%_55%/55%_45%_55%_45%] ${SPECTRUM} text-[#120d14]`}>
        <Sparkles className="size-6" />
      </span>
      <h2 className="font-display mt-7 text-[2.6rem] leading-[1] sm:text-6xl">
        Thank you{firstName ? `, ${firstName}` : ""}.
        <br />
        <span className="text-[#e9b44c]">Now press send.</span>
      </h2>
      <p className="mt-6 max-w-lg text-[17px] leading-relaxed text-white/65">
        WhatsApp has opened with your answers to me. Press send there and I will start listening for your colours. If it did not open,
        use the button below.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <a href={link} target="_blank" rel="noopener noreferrer" className={`group ${GOLD_BUTTON}`}>
          <MessageCircle className="size-5" /> Open WhatsApp again
        </a>
        <button type="button" onClick={onCopy} className={GHOST_BUTTON}>
          {copied ? <Check className="size-5" /> : <Copy className="size-5" />}
          {copied ? "Copied" : "Copy my answers"}
        </button>
      </div>
      <div className="mt-12 border-t border-white/10 pt-6 text-sm leading-relaxed text-white/45">
        Your answers stay saved on this device, so nothing is lost.{" "}
        <button type="button" onClick={onReview} className="text-white/70 underline underline-offset-4 hover:text-[#e9b44c]">
          See them again
        </button>{" "}
        or, once they have arrived,{" "}
        <button type="button" onClick={onClear} className="text-white/70 underline underline-offset-4 hover:text-[#e9b44c]">
          clear them from this device
        </button>
        .
      </div>
    </section>
  );
}
