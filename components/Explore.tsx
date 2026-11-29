"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { RotateCcw } from "lucide-react";
import type { Venue } from "@/db/schema";
import {
  EVENT_TYPES,
  EVENT_TYPE_LABELS,
  type EventType,
} from "@/lib/constants";
import { formatINR } from "@/lib/format";
import type { ExploreFilter } from "@/lib/events";
import { EASE } from "@/lib/motion";
import VenueCard from "./VenueCard";
import { Reveal } from "./Reveal";

const MAX_GUESTS = 1500;
const MAX_BUDGET = 700000;
const MIN_BUDGET = 100000;

type Filters = {
  eventType: EventType | "all";
  city: string;
  guests: number;
  budget: number;
};

const DEFAULTS: Filters = {
  eventType: "all",
  city: "all",
  guests: 0,
  budget: MAX_BUDGET,
};

const chip =
  "rounded-full border px-5 py-2.5 text-sm font-medium transition-colors duration-300 ";

export default function Explore({ venues }: { venues: Venue[] }) {
  const [f, setF] = useState<Filters>(DEFAULTS);

  const cities = useMemo(
    () => Array.from(new Set(venues.map((v) => v.city))).sort(),
    [venues]
  );

  useEffect(() => {
    const handler = (e: Event) => {
      const d = ((e as CustomEvent<ExploreFilter>).detail ?? {}) as ExploreFilter;
      setF({
        eventType:
          d.eventType && (EVENT_TYPES as readonly string[]).includes(d.eventType)
            ? (d.eventType as EventType)
            : "all",
        city: d.city && cities.includes(d.city) ? d.city : "all",
        guests: d.guests
          ? Math.min(Math.max(Math.round(d.guests / 10) * 10, 10), MAX_GUESTS)
          : 0,
        budget: d.maxBudget
          ? Math.min(Math.max(d.maxBudget, MIN_BUDGET), MAX_BUDGET)
          : MAX_BUDGET,
      });
    };
    window.addEventListener("vv:filter", handler);
    return () => window.removeEventListener("vv:filter", handler);
  }, [cities]);

  const results = useMemo(
    () =>
      venues.filter(
        (v) =>
          (f.eventType === "all" || v.eventTypes.includes(f.eventType)) &&
          (f.city === "all" || v.city === f.city) &&
          (f.guests === 0 ||
            (v.capacityMin <= f.guests && v.capacityMax >= f.guests)) &&
          (f.budget >= MAX_BUDGET || v.pricePerDay <= f.budget)
      ),
    [venues, f]
  );

  const isDefault =
    f.eventType === "all" && f.city === "all" && f.guests === 0 && f.budget >= MAX_BUDGET;

  const reset = () => setF(DEFAULTS);

  return (
    <section id="explore" className="bg-sand py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <p className="eyebrow">Explore the collection</p>
          <h2 className="mt-4 max-w-3xl font-display text-4xl font-light leading-[1.05] tracking-tight md:text-6xl">
            Narrow it down to <em className="italic text-brass">your kind of day.</em>
          </h2>
        </Reveal>

        <Reveal delay={0.1} className="mt-12">
          <div className="rounded-[1.25rem] border border-line bg-paper p-6 md:p-8">
            <div className="flex flex-wrap gap-2.5" role="group" aria-label="Event type">
              <button
                type="button"
                onClick={() => setF({ ...f, eventType: "all" })}
                aria-pressed={f.eventType === "all"}
                className={
                  chip +
                  (f.eventType === "all"
                    ? "border-ink bg-ink text-paper"
                    : "border-line hover:border-ink")
                }
              >
                All events
              </button>
              {EVENT_TYPES.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setF({ ...f, eventType: t })}
                  aria-pressed={f.eventType === t}
                  className={
                    chip +
                    (f.eventType === t
                      ? "border-ink bg-ink text-paper"
                      : "border-line hover:border-ink")
                  }
                >
                  {EVENT_TYPE_LABELS[t]}
                </button>
              ))}
            </div>

            <div className="mt-8 grid gap-8 md:grid-cols-3">
              <div>
                <label
                  htmlFor="f-city"
                  className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone"
                >
                  City
                </label>
                <select
                  id="f-city"
                  value={f.city}
                  onChange={(e) => setF({ ...f, city: e.target.value })}
                  className="mt-3 w-full rounded-full border border-line bg-paper px-5 py-3 text-sm outline-none transition focus:border-ink"
                >
                  <option value="all">All cities</option>
                  {cities.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <div className="flex items-baseline justify-between">
                  <label
                    htmlFor="f-guests"
                    className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone"
                  >
                    Guests
                  </label>
                  <span className="text-sm font-semibold">
                    {f.guests === 0 ? "Any" : f.guests}
                  </span>
                </div>
                <input
                  id="f-guests"
                  type="range"
                  min={0}
                  max={MAX_GUESTS}
                  step={10}
                  value={f.guests}
                  onChange={(e) => setF({ ...f, guests: Number(e.target.value) })}
                  className="mt-5 w-full accent-brass"
                />
              </div>

              <div>
                <div className="flex items-baseline justify-between">
                  <label
                    htmlFor="f-budget"
                    className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone"
                  >
                    Budget per day
                  </label>
                  <span className="text-sm font-semibold">
                    {f.budget >= MAX_BUDGET ? "Any" : "Up to " + formatINR(f.budget)}
                  </span>
                </div>
                <input
                  id="f-budget"
                  type="range"
                  min={MIN_BUDGET}
                  max={MAX_BUDGET}
                  step={10000}
                  value={f.budget}
                  onChange={(e) => setF({ ...f, budget: Number(e.target.value) })}
                  className="mt-5 w-full accent-brass"
                />
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-line pt-5">
              <p className="text-sm text-stone" aria-live="polite">
                Showing <strong className="text-ink">{results.length}</strong> of{" "}
                {venues.length} venues
              </p>
              <button
                type="button"
                onClick={reset}
                disabled={isDefault}
                className="flex items-center gap-2 text-sm font-semibold text-ink transition hover:text-brass disabled:opacity-30 disabled:hover:text-ink"
              >
                <RotateCcw size={14} /> Reset filters
              </button>
            </div>
          </div>
        </Reveal>

        <motion.div
          layout
          className="mt-14 grid gap-x-6 gap-y-14 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {results.map((v) => (
              <motion.div
                key={v.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.55, ease: EASE }}
              >
                <VenueCard venue={v} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {results.length === 0 && (
          <div className="mt-14 rounded-[1.25rem] border border-dashed border-line py-20 text-center">
            <p className="font-display text-3xl font-light">No venues match those filters.</p>
            <p className="mt-3 text-stone">
              Try a different city, a larger budget or fewer guests.
            </p>
            <button
              type="button"
              onClick={reset}
              className="mt-8 rounded-full bg-ink px-7 py-3 text-sm font-semibold text-paper transition hover:bg-brass"
            >
              Reset filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
