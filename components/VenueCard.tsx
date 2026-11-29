"use client";

import Image from "next/image";
import { ArrowUpRight, Check, Plus, Users } from "lucide-react";
import type { Venue } from "@/db/schema";
import { EVENT_TYPE_LABELS, type EventType } from "@/lib/constants";
import { formatINR } from "@/lib/format";
import { openVenue } from "@/lib/events";
import { useCompare } from "./CompareProvider";

export default function VenueCard({ venue }: { venue: Venue }) {
  const cover = venue.images[0];
  const { ids, isFull, toggle } = useCompare();
  const selected = ids.includes(venue.id);
  const blocked = isFull && !selected;

  return (
    <article className="group relative">
      <div className="relative aspect-[4/3] overflow-hidden rounded-[1.25rem] bg-sand">
        {cover && (
          <Image
            src={cover}
            alt={venue.name + " in " + venue.city}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
          />
        )}
        <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3.5 py-1.5 text-xs font-semibold backdrop-blur">
          {venue.city}
        </span>
        <button
          type="button"
          onClick={() => toggle(venue.id)}
          disabled={blocked}
          aria-pressed={selected}
          title={blocked ? "You can compare up to 3 venues" : undefined}
          className={
            "absolute right-4 top-4 z-10 flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold backdrop-blur transition disabled:cursor-not-allowed disabled:opacity-50 " +
            (selected
              ? "bg-ink text-paper"
              : "bg-paper/90 text-ink hover:bg-ink hover:text-paper")
          }
        >
          {selected ? <Check size={13} /> : <Plus size={13} />}
          {selected ? "Added" : "Compare"}
        </button>
      </div>

      <div className="mt-5 flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl font-light tracking-tight">
            <button
              type="button"
              onClick={() => openVenue(venue.id)}
              className="text-left after:absolute after:inset-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass"
            >
              {venue.name}
            </button>
          </h3>
          <p className="mt-1 text-sm text-stone">{venue.tagline}</p>
        </div>
        <ArrowUpRight
          size={20}
          className="mt-1 shrink-0 text-stone transition duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-brass"
        />
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-line pt-4 text-sm text-stone">
        <span className="flex items-center gap-1.5">
          <Users size={15} />
          {venue.capacityMin}–{venue.capacityMax} guests
        </span>
        <span className="ml-auto text-ink">
          From <strong className="font-semibold">{formatINR(venue.pricePerDay)}</strong> / day
        </span>
      </div>

      <div className="mt-3 flex flex-wrap gap-2">
        {venue.eventTypes.map((t) => (
          <span
            key={t}
            className="rounded-full border border-line px-3 py-1 text-[11px] font-medium text-stone"
          >
            {EVENT_TYPE_LABELS[t as EventType] ?? t}
          </span>
        ))}
      </div>
    </article>
  );
}
