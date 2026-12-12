"use client";

import { ArrowRight, MessageCircle } from "lucide-react";
import { SOUL_PORTRAIT_TIERS } from "@/content/site";
import { startCommission, type CommissionStart } from "./events";
import { whatsappLink } from "./whatsapp";

/** A link to the commission form that also preselects it on the way. */
export function CommissionLink({
  start,
  className,
  children,
}: {
  start: CommissionStart;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <a href="#commission" onClick={() => startCommission(start)} className={className}>
      {children}
    </a>
  );
}

/** Soul-portrait sizes as three canvases on a wall; each one asks Maria about it on WhatsApp. */
export function Tiers() {
  return (
    <div className="grid gap-4 md:grid-cols-3">
      {SOUL_PORTRAIT_TIERS.map((tier) => (
        <article
          key={tier.name}
          className="relative flex flex-col rounded-2xl border border-white/10 bg-[#1a131e] p-6 transition-transform duration-500 hover:-translate-y-1"
        >
          <p className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-white/50">{tier.name}</p>
          <p className="font-display mt-3 text-4xl leading-none">{tier.size}</p>
          <p className="mt-5 text-[15px] leading-relaxed text-white/65">{tier.note}</p>
          <dl className="mb-6 mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5 font-mono text-[10.5px] uppercase tracking-[0.16em]">
            <div>
              <dt className="text-white/40">Price</dt>
              <dd className="mt-1 text-lg tracking-normal text-[#f3ead9]">{tier.from ?? "On request"}</dd>
            </div>
            {tier.weeks && (
              <div>
                <dt className="text-white/40">Takes</dt>
                <dd className="mt-1 text-lg tracking-normal text-[#f3ead9]">{tier.weeks}</dd>
              </div>
            )}
          </dl>
          <a
            href={whatsappLink(`Hi Maria! I'd love a soul portrait, ${tier.name} (${tier.size}). How does it work?`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-auto inline-flex h-11 items-center justify-center gap-2 rounded-full border border-white/15 text-sm font-semibold text-white/85 transition-colors hover:border-[#e9b44c] hover:text-[#e9b44c]"
          >
            <MessageCircle className="size-4" /> Ask about this one <ArrowRight className="size-4" />
          </a>
        </article>
      ))}
    </div>
  );
}
