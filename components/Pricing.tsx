"use client";

import { ArrowRight, Check } from "lucide-react";
import type { Venue } from "@/db/schema";
import { formatINR } from "@/lib/format";
import { applyExploreFilter } from "@/lib/events";
import { Reveal } from "./Reveal";

const TIERS = [
  {
    key: "intimate",
    name: "Intimate",
    blurb: "Rooftops, lounges and focused corporate days.",
    min: 0,
    max: 200000,
    cap: 200000,
    highlight: false,
    includes: [
      "Venue hire for the day",
      "Basic lighting and sound",
      "On-site coordinator",
      "Add-ons priced separately",
    ],
  },
  {
    key: "signature",
    name: "Signature",
    blurb: "Lawns, resorts and beachfront celebrations.",
    min: 200000,
    max: 400000,
    cap: 400000,
    highlight: true,
    includes: [
      "Everything in Intimate",
      "Decor-ready lawns and decks",
      "Preferred caterer access",
      "Guest rooms and green rooms",
    ],
  },
  {
    key: "grand",
    name: "Grand",
    blurb: "Heritage palaces and large ballrooms.",
    min: 400000,
    max: Infinity,
    cap: 700000,
    highlight: false,
    includes: [
      "Everything in Signature",
      "Heritage and ballroom settings",
      "Multi-day hire options",
      "Dedicated event manager",
    ],
  },
];

export default function Pricing({ venues }: { venues: Venue[] }) {
  const tiers = TIERS.map((t) => {
    const bucket = venues.filter(
      (v) => v.pricePerDay >= t.min && v.pricePerDay < t.max
    );
    const from = bucket.length ? Math.min(...bucket.map((v) => v.pricePerDay)) : null;
    return { ...t, bucket, from };
  });

  return (
    <section id="pricing" className="bg-paper py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="eyebrow">Pricing</p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-light leading-[1.05] tracking-tight md:text-6xl">
              Clear starting points, <em className="italic text-brass">no surprises.</em>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-base leading-relaxed text-stone md:text-lg">
              Venues fall into three bands by day rate. Pick a band to see what
              sits inside it.
            </p>
          </Reveal>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {tiers.map((t, i) => (
            <Reveal key={t.key} delay={i * 0.1} className="h-full">
              <div
                className={
                  "flex h-full flex-col rounded-[1.25rem] p-8 md:p-9 " +
                  (t.highlight
                    ? "bg-ink text-paper md:-my-4 md:py-12"
                    : "border border-line bg-paper")
                }
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-3xl font-light tracking-tight">{t.name}</h3>
                  {t.highlight && (
                    <span className="rounded-full bg-brass px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-paper">
                      Most popular
                    </span>
                  )}
                </div>
                <p className={"mt-3 text-sm " + (t.highlight ? "text-paper/70" : "text-stone")}>
                  {t.blurb}
                </p>

                <div className="mt-8">
                  <p className={"text-[11px] font-semibold uppercase tracking-[0.18em] " + (t.highlight ? "text-paper/60" : "text-stone")}>
                    From
                  </p>
                  <p className="mt-1 font-display text-5xl font-light tracking-tight">
                    {t.from ? formatINR(t.from) : "-"}
                    <span className={"text-base " + (t.highlight ? "text-paper/60" : "text-stone")}>
                      {" "}
                      / day
                    </span>
                  </p>
                </div>

                <ul className="mt-8 space-y-3.5">
                  {t.includes.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm">
                      <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-brass/20 text-brass">
                        <Check size={12} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                {t.bucket.length > 0 && (
                  <p className={"mt-8 border-t pt-6 text-sm " + (t.highlight ? "border-paper/15 text-paper/60" : "border-line text-stone")}>
                    {t.bucket.map((v) => v.name).join(", ")}
                  </p>
                )}

                <button
                  type="button"
                  onClick={() => applyExploreFilter({ maxBudget: t.cap })}
                  className={
                    "group mt-8 flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition " +
                    (t.highlight
                      ? "bg-paper text-ink hover:bg-brass hover:text-paper"
                      : "bg-ink text-paper hover:bg-brass")
                  }
                >
                  {t.cap >= 700000
                    ? "Show all venues"
                    : "Show venues up to " + formatINR(t.cap)}
                  <ArrowRight
                    size={16}
                    className="transition-transform duration-500 group-hover:translate-x-1"
                  />
                </button>
              </div>
            </Reveal>
          ))}
        </div>

        <p className="mt-10 text-center text-sm text-stone">
          Indicative starting prices per day. Final quotes depend on the date,
          guest count and catering.
        </p>
      </div>
    </section>
  );
}
