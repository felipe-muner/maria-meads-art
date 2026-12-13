"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { PROCESS, SOUL_PORTRAIT_COVER } from "@/content/site";

/**
 * The four soul-portrait steps as a scroll story: the picture stays pinned while the steps pass,
 * changes with each step, and the step being read lights up. Before the first step it shows the
 * finished portrait.
 */
export function ProcessStory() {
  const [active, setActive] = useState(-1);
  const steps = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    // The step that has crossed a line a little below the middle of the screen is the one being read
    // (on phones that is just under the pinned picture). Worked out from where the steps are, so a
    // jump straight to the section, from the menu for example, still shows the right picture.
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.61;
      let next = -1;
      steps.current.forEach((el, i) => {
        if (el && el.getBoundingClientRect().top <= line) next = i;
      });
      setActive(next);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      cancelAnimationFrame(frame);
    };
  }, []);

  const frames = [
    { src: SOUL_PORTRAIT_COVER.image, alt: SOUL_PORTRAIT_COVER.alt, caption: SOUL_PORTRAIT_COVER.caption },
    ...PROCESS.map((p) => ({ src: p.image, alt: p.alt, caption: `${p.step} · ${p.title}` })),
  ];
  const shown = active + 1;

  return (
    <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
      {/* The pinned picture. On phones it sits on top and the steps pass underneath it. */}
      <div className="sticky top-16 z-10 -mx-5 self-start bg-[#160f1a] px-5 pb-5 pt-3 sm:-mx-8 sm:px-8 lg:order-2 lg:top-24 lg:mx-0 lg:bg-transparent lg:p-0">
        <div className="relative h-[44svh] overflow-hidden rounded-2xl bg-[#1a131e] lg:h-[calc(100svh-8rem)]">
          {frames.map((f, i) => (
            <div
              key={f.src}
              aria-hidden={i !== shown}
              className={`absolute inset-0 transition-[opacity,transform] duration-[1100ms] ease-out motion-reduce:transition-none ${
                i === shown ? "scale-100 opacity-100" : "scale-[1.06] opacity-0"
              }`}
            >
              {/* Phones: the whole painting, over a soft blurred copy of itself (same file, no extra download). */}
              <Image src={f.src} alt="" fill sizes="92vw" className="scale-110 object-cover opacity-50 blur-2xl lg:hidden" />
              <Image
                src={f.src}
                alt={i === shown ? f.alt : ""}
                fill
                sizes="(min-width: 1024px) 45vw, 92vw"
                className="object-contain lg:object-cover"
              />
            </div>
          ))}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-black/65 to-transparent" />
          <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-4 sm:inset-x-5 sm:bottom-5">
            <p aria-live="polite" className="font-mono text-[10.5px] uppercase tracking-[0.2em] text-white/85">
              {frames[shown].caption}
            </p>
            <div aria-hidden className="flex gap-1.5">
              {PROCESS.map((p, i) => (
                <span
                  key={p.step}
                  className={`h-1.5 rounded-full transition-all duration-500 ${i === active ? "w-6 bg-[#e9b44c]" : i < active ? "w-1.5 bg-white/70" : "w-1.5 bg-white/30"}`}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* The top padding holds the main picture on screen for a moment before the first step lights up. */}
      <ol className="pt-[8svh] lg:order-1 lg:pt-[70svh]">
        {PROCESS.map((p, i) => (
          <li
            key={p.step}
            ref={(el) => {
              steps.current[i] = el;
            }}
            className={`flex min-h-[42svh] items-center gap-5 transition-opacity duration-500 motion-reduce:transition-none sm:gap-7 lg:min-h-[56svh] ${
              i === active ? "opacity-100" : "opacity-30"
            }`}
          >
            <span className="font-display w-14 shrink-0 text-5xl leading-none text-[#e9b44c] sm:w-20 sm:text-6xl">{p.step}</span>
            <div>
              <h3 className="font-display text-3xl leading-tight sm:text-4xl">{p.title}</h3>
              <p className="mt-3 max-w-md text-[17px] leading-relaxed text-white/60">{p.body}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
