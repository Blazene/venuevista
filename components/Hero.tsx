"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { CITIES, EVENT_TYPES, EVENT_TYPE_LABELS } from "@/lib/constants";
import { HERO_IMAGE, unsplash } from "@/lib/images";
import { applyExploreFilter } from "@/lib/events";
import { EASE } from "@/lib/motion";

function Words({
  text,
  start = 0,
  className = "",
}: {
  text: string;
  start?: number;
  className?: string;
}) {
  return (
    <>
      {text.split(" ").map((word, i) => (
        <span
          key={i}
          className="inline-block overflow-hidden pb-[0.14em] align-bottom"
        >
          <motion.span
            className={"inline-block " + className}
            initial={{ y: "110%" }}
            animate={{ y: 0 }}
            transition={{ duration: 1.1, ease: EASE, delay: start + i * 0.08 }}
          >
            {word}&nbsp;
          </motion.span>
        </span>
      ))}
    </>
  );
}

const label =
  "block text-[11px] font-semibold uppercase tracking-[0.18em] text-paper/60";
const control =
  "mt-1 w-full bg-transparent text-base text-paper outline-none placeholder:text-paper/40 [&>option]:text-ink";

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "16%"]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-10%"]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const guests = Number(fd.get("guests"));
    applyExploreFilter({
      eventType: (fd.get("eventType") as string) || undefined,
      city: (fd.get("city") as string) || undefined,
      guests: guests > 0 ? guests : undefined,
    });
  }

  return (
    <section ref={ref} className="relative min-h-[100svh] overflow-hidden bg-ink">
      <motion.div
        style={reduce ? undefined : { y: imageY }}
        className="absolute inset-x-0 -top-[8%] h-[116%]"
      >
        <motion.div
          className="relative h-full w-full"
          initial={reduce ? false : { scale: 1.14 }}
          animate={{ scale: 1 }}
          transition={{ duration: 2.6, ease: EASE }}
        >
          <Image
            src={unsplash(HERO_IMAGE, 2400)}
            alt="An elegantly lit event venue at dusk"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </motion.div>

      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/35 to-ink/50" />

      <motion.div
        style={reduce ? undefined : { y: textY, opacity: fade }}
        className="relative z-10 mx-auto flex min-h-[100svh] max-w-7xl flex-col justify-end px-6 pb-10 pt-40 md:px-10 md:pb-16"
      >
        <motion.p
          className="eyebrow"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: EASE, delay: 0.2 }}
        >
          Weddings · Corporate · Celebrations
        </motion.p>

        <h1 className="mt-5 max-w-4xl font-display text-5xl font-light leading-[0.95] tracking-tight text-paper sm:text-6xl md:text-8xl">
          <Words text="Find the place where" start={0.3} />
          <br />
          <Words text="it happens." start={0.75} className="italic text-brass" />
        </h1>

        <motion.p
          className="mt-7 max-w-xl text-base leading-relaxed text-paper/75 md:text-lg"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: EASE, delay: 1.0 }}
        >
          Discover, compare and enquire about handpicked venues across India,
          from lakeside lawns to heritage palaces.
        </motion.p>

        <motion.form
          onSubmit={onSubmit}
          className="mt-10 flex flex-col gap-1 rounded-[1.25rem] border border-white/20 bg-white/10 p-2 backdrop-blur-xl md:flex-row md:items-center md:rounded-full"
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: EASE, delay: 1.2 }}
        >
          <div className="flex-1 px-5 py-3">
            <label htmlFor="hero-event" className={label}>
              Event
            </label>
            <select id="hero-event" name="eventType" defaultValue="" className={control}>
              <option value="">Any event</option>
              {EVENT_TYPES.map((t) => (
                <option key={t} value={t}>
                  {EVENT_TYPE_LABELS[t]}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1 border-t border-white/15 px-5 py-3 md:border-l md:border-t-0">
            <label htmlFor="hero-guests" className={label}>
              Guests
            </label>
            <input
              id="hero-guests"
              name="guests"
              type="number"
              min={10}
              max={5000}
              inputMode="numeric"
              placeholder="e.g. 150"
              className={control}
            />
          </div>

          <div className="flex-1 border-t border-white/15 px-5 py-3 md:border-l md:border-t-0">
            <label htmlFor="hero-city" className={label}>
              City
            </label>
            <select id="hero-city" name="city" defaultValue="" className={control}>
              <option value="">Anywhere</option>
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="group flex items-center justify-center gap-2 rounded-full bg-paper px-8 py-4 text-sm font-semibold text-ink transition hover:bg-brass hover:text-paper"
          >
            Find venues
            <ArrowRight
              size={16}
              className="transition-transform duration-500 group-hover:translate-x-1"
            />
          </button>
        </motion.form>
      </motion.div>
    </section>
  );
}
