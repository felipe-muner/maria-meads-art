"use client";

import { createContext, useContext, useEffect, useRef, useState } from "react";

const CoveredContext = createContext(false);

/** True once the rest of the page has slid all the way over the hero, so its canvas can rest. */
export const useHeroCovered = () => useContext(CoveredContext);

/** Height of the sticky header: the page has covered the hero when it reaches this line. */
const HEADER = 64;

/**
 * The hero, pinned on large screens while the page slides up over it (see .hero-pin in globals.css).
 * It measures its own height so a hero taller than the window scrolls fully into view before pinning.
 */
export function PinnedHero({ className, children }: { className?: string; children: React.ReactNode }) {
  const ref = useRef<HTMLElement>(null);
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    const hero = ref.current;
    if (!hero) return;
    const after = document.getElementById("after-hero");

    const measure = new ResizeObserver(() => hero.style.setProperty("--hero-h", `${hero.offsetHeight}px`));
    measure.observe(hero);

    let frame = 0;
    const check = () => {
      frame = 0;
      setCovered(after !== null && after.getBoundingClientRect().top <= HEADER);
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      measure.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
  }, []);

  return (
    <section ref={ref} className={className}>
      <CoveredContext.Provider value={covered}>{children}</CoveredContext.Provider>
    </section>
  );
}
