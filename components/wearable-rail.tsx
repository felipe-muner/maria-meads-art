"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, MessageCircle } from "lucide-react";
import { WORKS } from "@/content/site";
import { startCommission } from "./events";

const PIECES = WORKS.filter((w) => w.series === "Wearable art");
const GAP = 16;

/**
 * The wearable pieces in one row: swipe it on a phone, scroll it sideways or use the arrows on a
 * computer. A piece on Etsy opens its listing; any other piece starts a message about it.
 */
export function WearableRail() {
  const rail = useRef<HTMLUListElement>(null);
  const [edges, setEdges] = useState({ atStart: true, atEnd: false });

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const update = () => {
      const atStart = el.scrollLeft < 8;
      const atEnd = el.scrollLeft + el.clientWidth > el.scrollWidth - 8;
      setEdges((e) => (e.atStart === atStart && e.atEnd === atEnd ? e : { atStart, atEnd }));
    };
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const move = (direction: 1 | -1) => {
    const el = rail.current;
    const card = el?.querySelector("li");
    if (!el || !card) return;
    el.scrollBy({ left: direction * (card.getBoundingClientRect().width + GAP), behavior: "smooth" });
  };

  const arrow = "grid size-11 place-items-center rounded-full border border-white/15 text-white/80 transition-colors hover:border-[#e9b44c] hover:text-[#e9b44c] disabled:pointer-events-none disabled:opacity-30";

  return (
    <div>
      <div className="flex items-center justify-between gap-4">
        <p className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/45">{PIECES.length} pieces</p>
        <div className="hidden gap-2 sm:flex">
          <button type="button" onClick={() => move(-1)} disabled={edges.atStart} aria-label="Previous pieces" className={arrow}>
            <ArrowLeft className="size-4" />
          </button>
          <button type="button" onClick={() => move(1)} disabled={edges.atEnd} aria-label="More pieces" className={arrow}>
            <ArrowRight className="size-4" />
          </button>
        </div>
      </div>

      <ul
        ref={rail}
        // Runs to both edges of the screen; the padding lines the first card up with the heading.
        className="mx-[calc(50%-50vw)] mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-[max(1.25rem,calc(50vw-720px))] px-[max(1.25rem,calc(50vw-720px))] pb-2 [scrollbar-width:none] sm:scroll-px-[max(2rem,calc(50vw-720px))] sm:px-[max(2rem,calc(50vw-720px))] lg:scroll-px-[max(3rem,calc(50vw-720px))] lg:px-[max(3rem,calc(50vw-720px))] [&::-webkit-scrollbar]:hidden"
      >
        {PIECES.map((w) => {
          const card = (
            <>
              <Image
                src={w.image}
                alt={`${w.title} — ${w.medium}`}
                fill
                sizes="(min-width: 1024px) 23vw, (min-width: 640px) 40vw, 72vw"
                className="object-cover transition duration-700 group-hover:scale-[1.04]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#120d14]/90 via-transparent to-transparent" />
              <div className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-3">
                <div>
                  <h3 className="font-display text-3xl leading-none">{w.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-white/65">{w.medium}</p>
                  {w.size && <p className="mt-3 font-mono text-[10px] uppercase tracking-[0.2em] text-[#e9b44c]">{w.size}</p>}
                </div>
                <span className="mb-0.5 inline-flex shrink-0 items-center gap-1 font-mono text-[10px] uppercase tracking-[0.18em] text-white/70 transition-colors group-hover:text-[#e9b44c]">
                  {w.etsy ? (
                    <>
                      Etsy <ArrowUpRight className="size-3.5" />
                    </>
                  ) : (
                    <>
                      <MessageCircle className="size-3.5" /> Ask
                    </>
                  )}
                </span>
              </div>
            </>
          );
          const cardClass = "group relative block aspect-[2/3] overflow-hidden rounded-2xl bg-[#1a131e]";
          return (
            <li key={w.slug} className="w-[72vw] shrink-0 snap-start sm:w-[40vw] lg:w-[min(23vw,340px)]">
              {w.etsy ? (
                <a href={w.etsy} target="_blank" rel="noopener noreferrer" className={cardClass}>
                  {card}
                </a>
              ) : (
                <a
                  href="#commission"
                  onClick={() => startCommission({ type: "Hand-painted denim", note: `I'm interested in "${w.title}".` })}
                  className={cardClass}
                >
                  {card}
                </a>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
