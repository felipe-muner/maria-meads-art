import Image from "next/image";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Mail, MapPin, MessageCircle, Palette, ShoppingBag } from "lucide-react";
import { CommissionForm } from "@/components/commission-form";
import { CommissionLink, Tiers } from "@/components/commission-link";
import { HeroStage } from "@/components/hero-stage";
import { InstagramIcon } from "@/components/instagram-icon";
import { Reveal } from "@/components/reveal";
import { whatsappLink } from "@/components/whatsapp";
import { WorksGrid } from "@/components/works-grid";
import { ABOUT, ARTIST, COLLECTORS, FAQ, OBJECTS, PRINTS, PROCESS, SOUL_PORTRAIT_ASK, STUDIO_GALLERY, WORKS } from "@/content/site";

const ORIGINALS = WORKS.filter((w) => w.series !== "Wearable art").length;
const WEARABLES = WORKS.filter((w) => w.series === "Wearable art").length;
const PRINT_COUNT = PRINTS.length;

const STATS = [
  { v: ORIGINALS, l: "Original works" },
  { v: PRINT_COUNT, l: "Art prints" },
  { v: WEARABLES, l: "Wearable one-offs" },
] as const;

const TICKER = ["Soul portraits", "Visionary canvases", "Animals & nature", "Hand-painted denim", "Fine-art prints"];

const NAV = [
  { href: "#works", label: "Works" },
  { href: "#portraits", label: "Soul portraits" },
  { href: "#wearable", label: "Wearable" },
  { href: "#prints", label: "Prints" },
  { href: "#about", label: "About" },
] as const;

const SPECTRUM = "bg-[linear-gradient(90deg,#e9b44c,#ef6f8b,#9b6ff2,#42c8c0)]";

/* Film grain over the whole page — gesso, not gloss. */
const GRAIN = `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='180' height='180'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`;

function Kicker({ children }: { children: React.ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.26em] text-[#e9b44c]">
      <span className="h-px w-8 bg-[#e9b44c]" />
      {children}
    </p>
  );
}

function SectionHead({ kicker, title, aside }: { kicker: string; title: React.ReactNode; aside?: string }) {
  return (
    <Reveal className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
      <div>
        <Kicker>{kicker}</Kicker>
        <h2 className="font-display mt-4 max-w-3xl text-balance text-[2.8rem] leading-[0.98] sm:text-6xl lg:text-[4.6rem]">{title}</h2>
      </div>
      {aside && <p className="max-w-sm leading-relaxed text-white/55 lg:pb-2">{aside}</p>}
    </Reveal>
  );
}

type LogoVersion = "original" | "light";

/**
 * Maria's logo. "original": exactly as she made it, as a round badge (public/brand/logo.png).
 * "light": redrawn cream and gold for the dark page (public/brand/logo-light.png).
 */
function Logo({ className = "size-10", priority = false, version = "original" }: { className?: string; priority?: boolean; version?: LogoVersion }) {
  const src = version === "light" ? "/brand/logo-light.png" : "/brand/logo.png";
  return <Image src={src} alt="" width={512} height={512} priority={priority} className={`shrink-0 ${className}`} />;
}

export default function Home() {
  return (
    <div
      id="top"
      className="relative min-h-dvh overflow-x-clip bg-[#120d14] font-sans text-[#f3ead9] antialiased selection:bg-[#e9b44c] selection:text-[#120d14]"
    >
      <div aria-hidden className="pointer-events-none fixed inset-0 z-[45] opacity-[0.07] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />
      {/* TEMPORARY: two headers so Maria can choose her logo. Keep the one she picks and delete the other. */}
      <div className="sticky top-0 z-50">
        <Nav version="original" option="A · her original" />
        <Nav version="light" option="B · light version" />
      </div>
      <Hero />
      <Ticker />
      <Works />
      <SoulPortraits />
      <Wearable />
      <Prints />
      <About />
      <Collectors />
      <Questions />
      <Commission />
      <Footer />
    </div>
  );
}

function Nav({ version = "original", option }: { version?: LogoVersion; option?: string }) {
  return (
    <header className="border-b border-white/[0.07] bg-[#120d14]/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-3 px-5 sm:px-8 lg:px-12">
        <a href="#top" className="flex min-w-0 items-center gap-3">
          <Logo priority version={version} />
          <span className="font-display text-xl leading-none tracking-wide">{ARTIST.name}</span>
          {option ? (
            <span className="shrink-0 rounded-full bg-[#e9b44c]/15 px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-[#f0c76d]">
              {option.split(" · ")[0]}
              <span className="hidden sm:inline"> · {option.split(" · ")[1]}</span>
            </span>
          ) : (
            <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-white/40 lg:inline">Visionary art</span>
          )}
        </a>
        <nav className="hidden items-center gap-7 md:flex">
          {NAV.map((item) => (
            <a key={item.href} href={item.href} className="text-[15px] text-white/65 transition-colors hover:text-[#e9b44c]">
              {item.label}
            </a>
          ))}
        </nav>
        <CommissionLink
          start={{ type: "Soul portrait" }}
          className="inline-flex h-10 items-center gap-2 rounded-full bg-[#e9b44c] px-4 text-sm font-semibold text-[#120d14] transition-colors hover:bg-[#f3ead9]"
        >
          Commission <ArrowRight className="size-4" />
        </CommissionLink>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_15%_10%,rgba(233,180,76,0.14),transparent_70%),radial-gradient(40%_50%_at_90%_90%,rgba(66,200,192,0.12),transparent_70%),radial-gradient(45%_45%_at_60%_40%,rgba(155,111,242,0.1),transparent_70%)]"
      />
      <div className="mx-auto grid max-w-[1440px] gap-12 px-5 pb-16 pt-10 sm:px-8 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-stretch lg:gap-16 lg:px-12 lg:pb-14 lg:pt-14">
        <div className="flex flex-col justify-center">
          <Reveal>
            <Kicker>Visionary painter · soul portraits · wearable art</Kicker>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="font-display mt-6 text-[3.4rem] leading-[0.96] sm:text-[4.6rem] lg:text-[clamp(4rem,5.4vw,6.2rem)]">
              Colour for the
              <br />
              <span className="bg-[linear-gradient(90deg,#e9b44c,#ef6f8b_45%,#9b6ff2_75%,#42c8c0)] bg-clip-text text-transparent">beautiful chaos.</span>
            </h1>
          </Reveal>
          <Reveal delay={160}>
            <p className="mt-7 max-w-[32rem] text-[17px] leading-relaxed text-white/65 sm:text-lg">
              {ARTIST.tagline}. Paintings layered glaze by glaze, portraits of the soul rather than the face, and denim you can dance in.
              The canvas is yours: move across it and paint.
            </p>
          </Reveal>
          <Reveal delay={240} className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href={whatsappLink(SOUL_PORTRAIT_ASK)}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex h-14 items-center gap-3 rounded-full bg-[#e9b44c] px-7 text-base font-semibold text-[#120d14] transition-colors hover:bg-[#f3ead9]"
            >
              <MessageCircle className="size-5" />
              Ask about a soul portrait
              <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
            </a>
            <a
              href="#works"
              className="inline-flex h-14 items-center gap-2 rounded-full border border-white/15 px-6 text-base text-white/85 transition-colors hover:border-[#e9b44c] hover:text-[#e9b44c]"
            >
              See the works <ArrowDownRight className="size-5" />
            </a>
          </Reveal>
          <Reveal delay={360} className="mt-12">
            <dl className="grid max-w-[36rem] grid-cols-2 gap-x-8 gap-y-6 border-t border-white/10 pt-6 sm:grid-cols-3">
              {STATS.map((s) => (
                <div key={s.l} className="flex flex-col gap-1">
                  <dt className="order-2 font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">{s.l}</dt>
                  <dd className="font-display order-1 text-4xl leading-none">{s.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
        <Reveal delay={120} from="right" className="flex flex-col">
          <HeroStage />
        </Reveal>
      </div>
    </section>
  );
}

function Ticker() {
  return (
    <div className={`marquee-viewport overflow-hidden py-3 text-[#120d14] [--marquee-duration:46s] ${SPECTRUM}`}>
      <div className="marquee-track">
        {[0, 1].map((copy) => (
          <ul key={copy} aria-hidden={copy === 1} className="flex shrink-0 items-center">
            {TICKER.map((item) => (
              <li key={item} className="font-display flex items-center whitespace-nowrap text-2xl leading-none">
                <span className="px-6">{item}</span>
                <span aria-hidden className="text-lg">
                  ✦
                </span>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}

function Works() {
  return (
    <section id="works" className="scroll-mt-16 px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <SectionHead
          kicker="The works"
          title={
            <>
              Paintings that <em className="text-[#e9b44c]">listen back.</em>
            </>
          }
          aside="Paintings on canvas and paper, round canvases, and denim painted by hand. Tap any work for its story."
        />
        <div className="mt-12">
          <WorksGrid />
        </div>
      </div>
    </section>
  );
}

function SoulPortraits() {
  return (
    <section id="portraits" className="scroll-mt-16 border-t border-white/[0.07] bg-[#160f1a] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div>
            <SectionHead
              kicker="Soul portraits"
              title={
                <>
                  Not your face.
                  <br />
                  <em className="text-[#e9b44c]">The weather inside it.</em>
                </>
              }
            />
            <Reveal delay={80}>
              <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-white/65">
                A soul portrait starts with a conversation, not a sitting. The animals that keep appearing in your life, the landscapes
                where you feel most yourself, the chapter you are closing: they become the composition. The likeness is there, but it is
                held by everything around it.
              </p>
            </Reveal>
            <ol className="mt-10 grid gap-6 sm:grid-cols-2">
              {PROCESS.map((p, i) => (
                <Reveal key={p.step} delay={i * 80}>
                  <li className="flex gap-4">
                    <span className="font-display text-3xl leading-none text-[#e9b44c]">{p.step}</span>
                    <div>
                      <h3 className="font-display text-2xl leading-tight">{p.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-white/55">{p.body}</p>
                    </div>
                  </li>
                </Reveal>
              ))}
            </ol>
            <Reveal delay={200} className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6">
              <a
                href={whatsappLink(SOUL_PORTRAIT_ASK)}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex h-14 shrink-0 items-center justify-center gap-3 rounded-full bg-[#e9b44c] px-7 text-base font-semibold text-[#120d14] transition-colors hover:bg-[#f3ead9]"
              >
                <MessageCircle className="size-5" />
                Ask how it works
                <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
              </a>
              <p className="max-w-xs text-sm leading-relaxed text-white/50">
                On WhatsApp. I reply with ten questions about your story, and paint your portrait from your answers.
              </p>
            </Reveal>
          </div>
          <Reveal delay={120} from="right" className="relative">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              <Image
                src="/art/gentle-earthling.jpg"
                alt="Gentle Earthling — a soul portrait in leaves and butterflies"
                fill
                sizes="(min-width: 1024px) 45vw, 92vw"
                className="object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -left-4 hidden w-[42%] overflow-hidden rounded-xl border-4 border-[#160f1a] shadow-2xl sm:block lg:-left-10">
              <div className="relative aspect-[3/4]">
                <Image src="/art/detail-face.jpg" alt="Detail of the face in Gentle Earthling" fill sizes="20vw" className="object-cover" />
              </div>
            </div>
            <p className="mt-10 font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/40 sm:pl-[46%]">Gentle Earthling</p>
          </Reveal>
        </div>
        <Reveal delay={100} className="mt-16">
          <Tiers />
        </Reveal>
      </div>
    </section>
  );
}

function Wearable() {
  const pieces = WORKS.filter((w) => w.series === "Wearable art");
  return (
    <section id="wearable" className="scroll-mt-16 border-t border-white/[0.07] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <SectionHead
          kicker="Wearable art"
          title={
            <>
              Paintings that <em className="text-[#e9b44c]">leave the house.</em>
            </>
          }
          aside="One-of-one denim, painted and embellished by hand. Choose a finished piece or have one painted with your own design."
        />
        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {pieces.map((w, i) => (
            <Reveal key={w.slug} delay={i * 90}>
              <a
                href={w.etsy ?? "#commission"}
                {...(w.etsy ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                className="group relative block aspect-[2/3] overflow-hidden rounded-2xl bg-[#1a131e]"
              >
                <Image
                  src={w.image}
                  alt={`${w.title} — ${w.medium}`}
                  fill
                  sizes="(min-width: 640px) 31vw, 92vw"
                  className="object-cover transition duration-700 group-hover:scale-[1.04]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#120d14]/90 via-transparent to-transparent" />
                <div className="absolute inset-x-5 bottom-5">
                  <h3 className="font-display text-3xl leading-none">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{w.medium}</p>
                  {w.size && <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#e9b44c]">{w.size}</p>}
                </div>
              </a>
            </Reveal>
          ))}
        </div>
        <Reveal delay={120} className="mt-10 flex flex-wrap items-center gap-4">
          <CommissionLink
            start={{ type: "Hand-painted denim", note: "I'd like a jacket painted with my own design." }}
            className="group inline-flex h-12 items-center gap-3 rounded-full bg-[#e9b44c] px-6 text-sm font-semibold text-[#120d14] transition-colors hover:bg-[#f3ead9]"
          >
            Paint me a jacket <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
          </CommissionLink>
        </Reveal>
      </div>
    </section>
  );
}

function Prints() {
  return (
    <section id="prints" className="scroll-mt-16 border-t border-white/[0.07] bg-[#160f1a] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <SectionHead
          kicker="Prints & objects"
          title={
            <>
              Take one <em className="text-[#e9b44c]">home.</em>
            </>
          }
          aside="Prints on archival matte paper, with sizes and prices in the Etsy shop. Tap one to see it there."
        />
        <ul className="mt-14 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-8">
          {PRINTS.map((p, i) => (
            <Reveal key={p.title} delay={(i % 3) * 70}>
              <li>
                <a href={p.etsy} target="_blank" rel="noopener noreferrer" className="group block">
                  <div className="relative overflow-hidden rounded-xl bg-[#f3ead9] p-[7%] shadow-[0_20px_40px_-24px_rgba(0,0,0,0.9)] transition-transform duration-500 group-hover:-translate-y-1">
                    <div className="relative w-full" style={{ aspectRatio: p.aspect }}>
                      <Image src={p.image} alt={`${p.title} print`} fill sizes="(min-width: 1024px) 22vw, 45vw" className="object-cover" />
                    </div>
                  </div>
                  <div className="mt-3 flex items-baseline justify-between gap-3">
                    <h3 className="font-display text-xl leading-tight">{p.title}</h3>
                    <ArrowUpRight className="size-4 shrink-0 text-[#e9b44c]" />
                  </div>
                  <p className="mt-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">Print on Etsy</p>
                </a>
              </li>
            </Reveal>
          ))}
        </ul>
        <div className="mt-12 grid gap-4 md:grid-cols-3 md:items-stretch">
          {OBJECTS.map((o, i) => (
            <Reveal key={o.title} delay={i * 80} className="h-full">
              <a
                href={o.etsy}
                target="_blank"
                rel="noopener noreferrer"
                className="flex h-full items-center gap-4 rounded-2xl border border-white/10 bg-[#1a131e] p-4 transition-colors hover:border-[#e9b44c]"
              >
                <div className="relative size-20 shrink-0 overflow-hidden rounded-lg">
                  <Image src={o.image} alt={o.title} fill sizes="80px" className="object-cover" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-display text-lg leading-tight">{o.title}</h3>
                  <p className="mt-1 text-xs leading-relaxed text-white/50">{o.note}</p>
                  <p className="mt-1.5 font-mono text-[11px] text-[#e9b44c]">See it on Etsy</p>
                </div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function About() {
  return (
    <section id="about" className="scroll-mt-16 border-t border-white/[0.07] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:gap-20">
          <Reveal from="left">
            <div className="relative aspect-[3/4] overflow-hidden rounded-2xl">
              <Image
                src="/art/portrait-2.jpg"
                alt="Maria Meads holding her painting Balance"
                fill
                sizes="(min-width: 1024px) 40vw, 92vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <div className="flex flex-col justify-center">
            <SectionHead
              kicker="About the artist"
              title={
                <>
                  Creatrix, <em className="text-[#e9b44c]">colourist,</em> keeper of symbols.
                </>
              }
            />
            <Reveal delay={80}>
              <div className="mt-8 grid gap-5 text-[17px] leading-relaxed text-white/65">
                {ABOUT.map((text) => (
                  <p key={text}>{text}</p>
                ))}
              </div>
            </Reveal>
            <Reveal delay={140} className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href={ARTIST.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-5 text-sm text-white/85 transition-colors hover:border-[#e9b44c] hover:text-[#e9b44c]"
              >
                <InstagramIcon className="size-4" /> {ARTIST.handle}
              </a>
              <span className="inline-flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/45">
                <Palette className="size-4 text-[#e9b44c]" /> Acrylic · ink · denim
              </span>
            </Reveal>
          </div>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {STUDIO_GALLERY.map((g, i) => (
            <Reveal key={g.src} delay={i * 80}>
              <figure>
                <div className="relative aspect-[3/4] overflow-hidden rounded-xl bg-[#1a131e]">
                  <Image src={g.src} alt={g.alt} fill sizes="(min-width: 1024px) 24vw, 46vw" className="object-cover" />
                </div>
                <figcaption className="mt-2 font-mono text-[10px] uppercase tracking-[0.18em] text-white/40">{g.note}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Collectors() {
  return (
    <section className="border-t border-white/[0.07] bg-[#160f1a] px-5 py-20 sm:px-8 sm:py-28 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        <SectionHead
          kicker="Collectors"
          title={
            <>
              Where the paintings <em className="text-[#e9b44c]">live now.</em>
            </>
          }
        />
        <div className="mt-14 grid gap-4 md:grid-cols-3">
          {COLLECTORS.map((c, i) => (
            <Reveal key={c.image} delay={i * 90} className="h-full">
              <figure className="overflow-hidden rounded-2xl border border-white/10 bg-[#1a131e]">
                <div className="relative aspect-[4/5]">
                  <Image src={c.image} alt={c.caption} fill sizes="(min-width: 768px) 31vw, 92vw" className="object-cover" />
                </div>
                <figcaption className="p-5 font-mono text-[10px] uppercase tracking-[0.2em] text-white/60">{c.caption}</figcaption>
              </figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function Questions() {
  return (
    <section className="border-t border-white/[0.07] px-5 py-20 sm:px-8 sm:py-24 lg:px-12">
      <div className="mx-auto grid max-w-[1440px] gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)]">
        <SectionHead kicker="Questions" title={<>Before you write.</>} />
        <Reveal delay={80}>
          <dl className="divide-y divide-white/10 border-y border-white/10">
            {FAQ.map((f) => (
              <details key={f.q} className="group py-5">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-6 text-lg [&::-webkit-details-marker]:hidden">
                  <dt>{f.q}</dt>
                  <span className="grid size-8 shrink-0 place-items-center rounded-full border border-white/15 text-[#e9b44c] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <dd className="mt-3 max-w-2xl leading-relaxed text-white/60">{f.a}</dd>
              </details>
            ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}

function Commission() {
  return (
    <section id="commission" className="scroll-mt-16 px-3 pb-6 sm:px-5">
      <div className="relative mx-auto max-w-[1440px] overflow-hidden rounded-2xl border border-white/10 bg-[#1a131e]">
        <div aria-hidden className={`h-2 ${SPECTRUM}`} />
        <div className="grid gap-12 px-6 py-14 sm:px-12 sm:py-20 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:px-16">
          <Reveal>
            <Kicker>Commission</Kicker>
            <h2 className="font-display mt-4 text-[3rem] leading-[0.98] sm:text-6xl lg:text-[4.4rem]">
              Tell me the story.
              <br />
              <em className="text-[#e9b44c]">I&apos;ll find the colours.</em>
            </h2>
            <p className="mt-6 max-w-md leading-relaxed text-white/60">
              Soul portraits, custom canvases, a jacket of your own. Write a few lines and we start from there.
            </p>
            <dl className="mt-10 grid gap-5 text-sm">
              <div className="flex items-start gap-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/10 text-[#e9b44c]">
                  <Mail className="size-4" />
                </span>
                <div>
                  <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Write</dt>
                  <dd className="mt-1 flex flex-col gap-0.5 text-white/80">
                    {ARTIST.whatsapp && (
                      <a href={whatsappLink()} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#e9b44c]">
                        WhatsApp {ARTIST.whatsapp}
                      </a>
                    )}
                    {ARTIST.email && (
                      <a href={`mailto:${ARTIST.email}`} className="transition-colors hover:text-[#e9b44c]">
                        {ARTIST.email}
                      </a>
                    )}
                    <a href={ARTIST.instagram} target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-[#e9b44c]">
                      {ARTIST.handle}
                    </a>
                  </dd>
                </div>
              </div>
              {ARTIST.base && (
                <div className="flex items-start gap-4">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/10 text-[#e9b44c]">
                    <MapPin className="size-4" />
                  </span>
                  <div>
                    <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Studio</dt>
                    <dd className="mt-1 leading-relaxed text-white/80">{ARTIST.base}</dd>
                  </div>
                </div>
              )}
            </dl>
          </Reveal>
          <Reveal delay={120}>
            <div className="rounded-2xl border border-white/10 bg-[#120d14] p-6 sm:p-8">
              <CommissionForm />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="relative overflow-hidden pt-16">
      <div className="mx-auto grid max-w-[1440px] gap-10 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-4 lg:px-12">
        <div>
          <p className="flex items-center gap-3">
            <Logo className="size-14" />
            <span className="font-display text-xl leading-none tracking-wide">{ARTIST.name}</span>
          </p>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/50">{ARTIST.tagline}.</p>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Explore</p>
          <ul className="mt-3 grid gap-1.5 text-sm text-white/75">
            {NAV.map((n) => (
              <li key={n.href}>
                <a href={n.href} className="transition-colors hover:text-[#e9b44c]">
                  {n.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Shop</p>
          <div className="mt-3 flex flex-col gap-1.5 text-sm text-white/75">
            <a href="#prints" className="inline-flex items-center gap-2 transition-colors hover:text-[#e9b44c]">
              <ShoppingBag className="size-4 text-[#e9b44c]" /> Prints & objects
            </a>
            <a href="#commission" className="inline-flex items-center gap-2 transition-colors hover:text-[#e9b44c]">
              <Mail className="size-4 text-[#e9b44c]" /> Commissions
            </a>
          </div>
        </div>
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-white/40">Follow</p>
          <div className="mt-3 flex items-center gap-3">
            <a
              href={ARTIST.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="grid size-10 place-items-center rounded-full border border-white/10 text-white/75 transition-colors hover:border-[#e9b44c] hover:text-[#e9b44c]"
            >
              <InstagramIcon className="size-4" />
            </a>
            <span className="font-mono text-[11px] text-white/45">{ARTIST.handle}</span>
          </div>
        </div>
      </div>
      <div className="mx-auto mt-12 flex max-w-[1440px] flex-col gap-2 px-5 font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/35 sm:flex-row sm:justify-between sm:px-8 lg:px-12">
        <span>© {new Date().getFullYear()} {ARTIST.studio}</span>
        <span>All artwork © {ARTIST.name}</span>
      </div>
      <div aria-hidden className={`mt-8 h-2 ${SPECTRUM}`} />
      <p
        aria-hidden
        className="font-display -mb-[0.2em] select-none bg-gradient-to-b from-[#e9b44c] via-[#e9b44c]/35 to-transparent bg-clip-text text-center text-[20vw] leading-[0.9] text-transparent"
      >
        Meads
      </p>
    </footer>
  );
}
