"use client";

import { ArrowUp } from "lucide-react";
import { scrollToId, scrollToTop } from "@/lib/scroll";

const links = [
  { label: "Occasions", id: "categories" },
  { label: "Venues", id: "explore" },
  { label: "Pricing", id: "pricing" },
  { label: "How it works", id: "how" },
  { label: "Enquire", id: "enquire" },
];

export default function Footer({ cities }: { cities: string[] }) {
  return (
    <footer className="border-t border-paper/10 bg-ink text-paper">
      <div className="mx-auto max-w-7xl px-6 py-16 md:px-10 md:py-20">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-display text-3xl font-light tracking-tight">
              Venue<em className="italic">Vista</em>
              <span className="text-brass">.</span>
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-paper/60">
              Discover, compare and enquire about venues for weddings, corporate
              events and private celebrations.
            </p>
          </div>

          <nav aria-label="Footer" className="md:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brass">
              Explore
            </p>
            <ul className="mt-5 space-y-3 text-sm">
              {links.map((l) => (
                <li key={l.id}>
                  <button
                    type="button"
                    onClick={() => scrollToId(l.id)}
                    className="text-paper/70 transition hover:text-paper"
                  >
                    {l.label}
                  </button>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brass">
              Cities
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {cities.map((c) => (
                <li
                  key={c}
                  className="rounded-full border border-paper/20 px-4 py-1.5 text-sm text-paper/70"
                >
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-16 flex flex-col gap-6 border-t border-paper/10 pt-8 text-xs text-paper/50 md:flex-row md:items-center md:justify-between">
          <p>
            &copy; {new Date().getFullYear()} VenueVista. A sample project: venues,
            prices and details are illustrative. Photography via Unsplash.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="group flex items-center gap-2 self-start font-semibold text-paper/80 transition hover:text-paper md:self-auto"
          >
            Back to top
            <span className="grid h-9 w-9 place-items-center rounded-full border border-paper/25 transition group-hover:bg-paper group-hover:text-ink">
              <ArrowUp size={15} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}
