"use client";

import { ArrowRight, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { CommissionLink } from "./commission-link";
import { InstagramIcon } from "./instagram-icon";

type Item = { href: string; label: string };

/**
 * The menu on phones and tablets: a button in the header that opens the sections full screen.
 * Computers show the links in the header instead (see Nav in app/page.tsx), so this is hidden from lg up.
 */
export function MobileMenu({ items, instagram, handle }: { items: readonly Item[]; instagram: string; handle: string }) {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    // The page behind stays still while the menu is open.
    const root = document.documentElement;
    const previous = root.style.overflow;
    root.style.overflow = "hidden";

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        button.current?.focus();
      }
    };
    // Widening the window to computer size shows the header links, so the menu closes.
    const wide = window.matchMedia("(min-width: 1024px)");
    const onWide = () => {
      if (wide.matches) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    wide.addEventListener("change", onWide);
    return () => {
      root.style.overflow = previous;
      window.removeEventListener("keydown", onKey);
      wide.removeEventListener("change", onWide);
    };
  }, [open]);

  return (
    <>
      <button
        ref={button}
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? "Close menu" : "Open menu"}
        className="inline-flex size-10 shrink-0 items-center justify-center rounded-full border border-white/15 text-white/85 transition-colors hover:border-[#e9b44c] hover:text-[#e9b44c] lg:hidden"
      >
        {open ? <X className="size-5" /> : <Menu className="size-5" />}
      </button>

      {/* Under the header, filling the screen. Any link inside closes it on the way. */}
      <div
        id="mobile-menu"
        inert={!open}
        onClick={(e) => {
          if (e.target instanceof Element && e.target.closest("a")) setOpen(false);
        }}
        className={`absolute inset-x-0 top-full flex h-[calc(100dvh-4rem)] flex-col overflow-y-auto bg-[#120d14] px-5 pb-8 pt-6 transition-[opacity,transform] duration-300 sm:px-8 lg:hidden ${
          open ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0"
        }`}
      >
        <nav aria-label="Sections">
          <ul className="flex flex-col">
            {items.map((item, i) => (
              <li key={item.href} className="border-b border-white/[0.08]">
                <a
                  href={item.href}
                  className="group flex items-center justify-between py-4 font-display text-[2rem] leading-none text-[#f3ead9] transition-colors hover:text-[#e9b44c]"
                >
                  <span>
                    <span className="mr-4 align-middle font-mono text-[10px] tracking-[0.2em] text-[#e9b44c]">{String(i + 1).padStart(2, "0")}</span>
                    {item.label}
                  </span>
                  <ArrowRight className="size-5 text-white/30 transition-colors group-hover:text-[#e9b44c]" />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="mt-auto flex flex-col gap-3 pt-10">
          <CommissionLink
            start={{ type: "Soul portrait" }}
            className="inline-flex h-14 items-center justify-center gap-2 rounded-full bg-[#e9b44c] px-6 text-base font-semibold text-[#120d14] transition-colors hover:bg-[#f3ead9]"
          >
            Commission a piece <ArrowRight className="size-5" />
          </CommissionLink>
          <a
            href={instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/15 text-sm text-white/80 transition-colors hover:border-[#e9b44c] hover:text-[#e9b44c]"
          >
            <InstagramIcon className="size-4" /> {handle}
          </a>
        </div>
      </div>
    </>
  );
}
