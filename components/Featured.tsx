"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, MapPin } from "lucide-react";
import type { Venue } from "@/db/schema";
import { formatINR } from "@/lib/format";
import { openVenue } from "@/lib/events";
import { Reveal } from "./Reveal";

export default function Featured({ venues }: { venues: Venue[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const featured = venues.filter((v) => v.featured);

  if (featured.length === 0) return null;

  const onScroll = () => {
    const el = rail.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setProgress(max > 0 ? el.scrollLeft / max : 0);
  };

  const nudge = (dir: 1 | -1) => {
    const el = rail.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.min(520, el.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <section id="featured" className="overflow-hidden bg-forest py-24 text-paper md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="eyebrow">Featured venues</p>
            <h2 className="mt-4 max-w-2xl font-display text-4xl font-light leading-[1.05] tracking-tight md:text-6xl">
              Handpicked for <em className="italic text-brass">unforgettable</em> days.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => nudge(-1)}
                aria-label="Previous venues"
                className="grid h-12 w-12 place-items-center rounded-full border border-paper/25 transition hover:bg-paper hover:text-ink"
              >
                <ArrowLeft size={18} />
              </button>
              <button
                type="button"
                onClick={() => nudge(1)}
                aria-label="Next venues"
                className="grid h-12 w-12 place-items-center rounded-full border border-paper/25 transition hover:bg-paper hover:text-ink"
              >
                <ArrowRight size={18} />
              </button>
            </div>
          </Reveal>
        </div>

        <div
          ref={rail}
          onScroll={onScroll}
          className="-mx-6 mt-14 flex snap-x snap-mandatory gap-5 overflow-x-auto px-6 pb-4 md:-mx-10 md:px-10 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {featured.map((v) => (
            <article
              key={v.id}
              className="group relative aspect-[4/5] w-[80vw] shrink-0 snap-start overflow-hidden rounded-[1.25rem] sm:w-[380px] lg:w-[420px]"
            >
              {v.images[0] && (
                <Image
                  src={v.images[0]}
                  alt={v.name}
                  fill
                  sizes="(min-width: 1024px) 420px, (min-width: 640px) 380px, 80vw"
                  className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-ink/20" />
              <span className="absolute left-5 top-5 flex items-center gap-1.5 rounded-full bg-paper/15 px-3.5 py-1.5 text-xs font-semibold backdrop-blur-md">
                <MapPin size={13} /> {v.city}
              </span>
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-7">
                <h3 className="font-display text-3xl font-light tracking-tight">
                  <button
                    type="button"
                    onClick={() => openVenue(v.id)}
                    className="text-left after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-[-6px] focus-visible:outline-brass"
                  >
                    {v.name}
                  </button>
                </h3>
                <p className="mt-2 text-sm text-paper/70">{v.tagline}</p>
                <div className="mt-5 flex items-center justify-between border-t border-paper/20 pt-4 text-sm">
                  <span className="text-paper/70">
                    Up to {v.capacityMax} guests
                  </span>
                  <span>
                    From <strong className="font-semibold">{formatINR(v.pricePerDay)}</strong>
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-8 h-px w-full bg-paper/15">
          <div
            className="h-px origin-left bg-brass transition-transform duration-300"
            style={{ transform: "scaleX(" + (0.15 + progress * 0.85) + ")" }}
          />
        </div>
      </div>
    </section>
  );
}
