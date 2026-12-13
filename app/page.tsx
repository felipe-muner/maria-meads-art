import Image from "next/image";
import { ArrowDownRight, ArrowRight, ArrowUpRight, Mail, MapPin, MessageCircle, Palette, ShoppingBag } from "lucide-react";
import { CommissionForm } from "@/components/commission-form";
import { CommissionLink, Tiers } from "@/components/commission-link";
import { HeroStage } from "@/components/hero-stage";
import { PinnedHero } from "@/components/pinned-hero";
import { ProcessStory } from "@/components/process-story";
import { InstagramIcon } from "@/components/instagram-icon";
import { Reveal } from "@/components/reveal";
import { whatsappLink } from "@/components/whatsapp";
import { WorksGrid } from "@/components/works-grid";
import { ABOUT, ARTIST, COLLECTORS, FAQ, HERO, OBJECTS, PRINTS, SOUL_PORTRAIT_ASK, SOUL_PORTRAIT_WALL, STUDIO_GALLERY, WORKS } from "@/content/site";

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

/** Maria's logo exactly as she made it, as a round badge (public/brand/logo.png, from logo-original.jpg). */
function Logo({ className = "size-10", priority = false }: { className?: string; priority?: boolean }) {
  return <Image src="/brand/logo.png" alt="" width={512} height={512} priority={priority} className={`shrink-0 ${className}`} />;
}

export default function Home() {
  return (
    <div
      id="top"
      className="relative min-h-dvh overflow-x-clip bg-[#120d14] font-sans text-[#f3ead9] antialiased selection:bg-[#e9b44c] selection:text-[#120d14]"
    >
      <div aria-hidden className="pointer-events-none fixed inset-0 z-[45] opacity-[0.07] mix-blend-overlay" style={{ backgroundImage: GRAIN }} />
      <Nav />
      <Hero />
      {/* Everything after the hero slides up over it on large screens (.after-hero in globals.css). */}
      <div id="after-hero" className="after-hero relative z-10 bg-[#120d14]">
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
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#120d14]/80 backdrop-blur-md">
      {/* A thin line in her colours that fills as you read down the page (.scroll-progress in globals.css). */}
      <div aria-hidden className={`scroll-progress absolute inset-x-0 -bottom-px h-[2px] ${SPECTRUM}`} />
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
        <a href="#top" className="flex items-center gap-3">
          <Logo priority />
          <span className="font-display text-xl leading-none tracking-wide">{ARTIST.name}</span>
          <span className="hidden font-mono text-[10px] uppercase tracking-[0.22em] text-white/40 lg:inline">Visionary art</span>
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
    <PinnedHero className="hero-pin relative isolate overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[radial-gradient(50%_60%_at_15%_10%,rgba(233,180,76,0.14),transparent_70%),radial-gradient(40%_50%_at_90%_90%,rgba(66,200,192,0.12),transparent_70%),radial-gradient(45%_45%_at_60%_40%,rgba(155,111,242,0.1),transparent_70%)]"
      />
      <div className="hero-recede mx-auto grid max-w-[1440px] gap-12 px-5 pb-16 pt-10 sm:px-8 lg:min-h-[calc(100svh-4rem)] lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-stretch lg:gap-16 lg:px-12 lg:pb-14 lg:pt-14">
        <div className="flex min-w-0 flex-col justify-center">
          <Reveal>
            <Kicker>Visionary painter · soul portraits · wearable art</Kicker>
          </Reveal>
          <Reveal delay={80}>
            <h1 className="font-display mt-6 text-[3.4rem] leading-[0.96] sm:text-[4.6rem] lg:text-[clamp(3.6rem,4.9vw,5.6rem)]">
              <span className="block text-balance">{HERO.title[0]}</span>
              <span className="block text-balance">
                <span className="bg-[linear-gradient(90deg,#e9b44c,#ef6f8b_45%,#9b6ff2_75%,#42c8c0)] bg-clip-text text-transparent">{HERO.title[1]}</span>
              </span>
            </h1>
          </Reveal>
          {/* On phones the buttons come straight after the title, so they show without scrolling. */}
          <Reveal delay={160} className="order-2 lg:order-none">
            <p className="mt-8 max-w-[32rem] lg:mt-7 text-[17px] leading-relaxed text-white/65 sm:text-lg">
              {HERO.intro}
            </p>
          </Reveal>
          <Reveal delay={240} className="order-1 mt-8 flex flex-wrap items-center gap-3 lg:order-none lg:mt-9">
            <a
              href={whatsappLink(SOUL_PORTRAIT_ASK)}
              target="_blank"
              rel="noopener noreferrer"
              className="cta-ring group relative inline-flex h-14 items-center gap-3 rounded-full bg-[#e9b44c] px-7 text-base font-semibold text-[#120d14] transition-colors hover:bg-[#f3ead9]"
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
          <Reveal delay={360} className="order-3 mt-12 lg:order-none">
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
        {/* min-w-0: lets the canvas shrink when the screen gets narrower (rotating a phone, resizing a window). */}
        <Reveal delay={120} from="right" className="flex min-w-0 flex-col">
          <HeroStage />
        </Reveal>
      </div>
    </PinnedHero>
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
        <SectionHead
          kicker="Soul portraits"
          title={
            <>
              Not your face.
              <br />
              <em className="text-[#e9b44c]">The weather inside it.</em>
            </>
          }
          aside="A soul portrait starts with a conversation, not a sitting. The animals that keep appearing in your life, the landscapes where you feel most yourself, the chapter you are closing: they become the composition."
        />
        <div className="mt-10 lg:mt-16">
          <ProcessStory />
        </div>
        <SoulPortraitWall />
        <Reveal delay={100} className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-6 lg:mt-16">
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
        <Reveal delay={100} className="mt-16">
          <Tiers />
        </Reveal>
      </div>
    </section>
  );
}

/** Every other soul portrait, in a masonry wall that keeps each picture's own shape. */
function SoulPortraitWall() {
  return (
    <div className="mt-16 lg:mt-24">
      <Reveal className="border-b border-white/10 pb-5">
        <h3 className="font-display text-3xl leading-tight sm:text-4xl">More soul portraits</h3>
      </Reveal>
      <div className="mt-8 columns-2 gap-3 sm:gap-4 md:columns-3 lg:columns-4">
        {SOUL_PORTRAIT_WALL.map((p, i) => (
          <Reveal key={p.src} delay={(i % 4) * 80} className="mb-3 break-inside-avoid sm:mb-4">
            <figure className="group relative overflow-hidden rounded-2xl bg-[#1a131e]">
              <Image
                src={p.src}
                alt={p.alt}
                width={p.width}
                height={p.height}
                sizes="(min-width: 1024px) 23vw, (min-width: 768px) 31vw, 46vw"
                className="h-auto w-full transition duration-700 group-hover:scale-[1.04]"
              />
              {p.caption && (
                <>
                  <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/70 to-transparent" />
                  <figcaption className="absolute inset-x-3 bottom-3 font-mono text-[10px] uppercase tracking-[0.18em] text-white/85 sm:inset-x-4 sm:bottom-4">
                    {p.caption}
                  </figcaption>
                </>
              )}
            </figure>
          </Reveal>
        ))}
      </div>
    </div>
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
