"use client";

import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Reveal } from "./Reveal";
import { applyExploreFilter } from "@/lib/events";
import { unsplash } from "@/lib/images";
import type { EventType } from "@/lib/constants";

type Tile = {
  type: EventType;
  title: string;
  blurb: string;
  image: string;
  box: string;
  sizes: string;
};

const tiles: Tile[] = [
  {
    type: "wedding",
    title: "Weddings",
    blurb: "Palaces, beaches and floral-arch lawns",
    image: "photo-1738025277281-582526f674c4",
    box: "md:col-span-7 h-[420px] md:h-[520px]",
    sizes: "(min-width: 768px) 58vw, 100vw",
  },
  {
    type: "corporate",
    title: "Corporate",
    blurb: "Auditoriums, ballrooms and retreats",
    image: "photo-1773828755374-0ee802d9f44b",
    box: "md:col-span-5 h-[360px] md:h-[520px]",
    sizes: "(min-width: 768px) 42vw, 100vw",
  },
  {
    type: "private-party",
    title: "Private parties",
    blurb: "Rooftops, lounges and sunset decks",
    image: "photo-1780821767845-9c0127cc9b7e",
    box: "md:col-span-4 h-[340px]",
    sizes: "(min-width: 768px) 33vw, 100vw",
  },
  {
    type: "banquet",
    title: "Banquets",
    blurb: "Grand halls built for large guest lists",
    image: "photo-1775346098928-cab0ac41b9a2",
    box: "md:col-span-4 h-[340px]",
    sizes: "(min-width: 768px) 33vw, 100vw",
  },
  {
    type: "outdoor",
    title: "Outdoor & lawns",
    blurb: "Lakesides, gardens and open skies",
    image: "photo-1766483679308-d39bd11e796d",
    box: "md:col-span-4 h-[340px]",
    sizes: "(min-width: 768px) 33vw, 100vw",
  },
];

export default function Categories() {
  return (
    <section
      id="categories"
      className="mx-auto max-w-7xl px-6 py-24 md:px-10 md:py-36"
    >
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <Reveal>
          <p className="eyebrow">Browse by occasion</p>
          <h2 className="mt-4 max-w-2xl font-display text-4xl font-light leading-[1.05] tracking-tight md:text-6xl">
            Every celebration, <em className="italic text-brass">a fitting setting.</em>
          </h2>
        </Reveal>
        <Reveal delay={0.1}>
          <p className="max-w-sm text-base leading-relaxed text-stone md:text-lg">
            Choose an occasion and we will narrow the collection to venues that
            suit it.
          </p>
        </Reveal>
      </div>

      <div className="mt-14 grid gap-4 md:grid-cols-12">
        {tiles.map((t, i) => (
          <Reveal key={t.type} delay={(i % 3) * 0.08} className={t.box}>
            <button
              type="button"
              onClick={() => applyExploreFilter({ eventType: t.type })}
              className="group relative block h-full w-full overflow-hidden rounded-[1.25rem] text-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brass"
            >
              <Image
                src={unsplash(t.image, 1400)}
                alt={t.title + " venues"}
                fill
                sizes={t.sizes}
                className="object-cover transition-transform duration-[1400ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 md:p-8">
                <div>
                  <h3 className="font-display text-3xl font-light text-paper md:text-4xl">
                    {t.title}
                  </h3>
                  <p className="mt-2 max-w-xs text-sm text-paper/75">{t.blurb}</p>
                </div>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-paper text-ink opacity-100 transition duration-500 md:translate-y-2 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100">
                  <ArrowUpRight size={20} />
                </span>
              </div>
            </button>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
