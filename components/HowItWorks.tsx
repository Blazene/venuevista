"use client";

import { useEffect, useMemo, useRef } from "react";
import {
  animate,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { Scale, Search, Send } from "lucide-react";
import type { Venue } from "@/db/schema";
import { EASE } from "@/lib/motion";
import { Reveal } from "./Reveal";

const STEPS = [
  {
    icon: Search,
    title: "Discover",
    text: "Filter by occasion, city, guest count and budget. The collection reshapes as you go.",
  },
  {
    icon: Scale,
    title: "Compare",
    text: "Shortlist up to three venues and view price, capacity and amenities side by side.",
  },
  {
    icon: Send,
    title: "Enquire",
    text: "Send one enquiry with your date and guest count. The venue team takes it from there.",
  },
];

function CountUp({ to, suffix = "" }: { to: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  const reduce = useReducedMotion();

  useEffect(() => {
    const el = ref.current;
    if (!inView || !el) return;
    if (reduce) {
      el.textContent = to.toLocaleString("en-IN") + suffix;
      return;
    }
    const controls = animate(0, to, {
      duration: 1.8,
      ease: EASE,
      onUpdate: (v) => {
        el.textContent = Math.round(v).toLocaleString("en-IN") + suffix;
      },
    });
    return () => controls.stop();
  }, [inView, reduce, to, suffix]);

  return <span ref={ref}>0{suffix}</span>;
}

export default function HowItWorks({ venues }: { venues: Venue[] }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 75%", "end 55%"],
  });

  const stats = useMemo(
    () => [
      { value: venues.length, suffix: "", label: "Curated venues" },
      { value: new Set(venues.map((v) => v.city)).size, suffix: "", label: "Cities" },
      {
        value: venues.length ? Math.max(...venues.map((v) => v.capacityMax)) : 0,
        suffix: "+",
        label: "Guests at our largest venue",
      },
      { value: 5, suffix: "", label: "Kinds of celebration" },
    ],
    [venues]
  );

  return (
    <section id="how" className="bg-sand py-24 md:py-36">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <Reveal>
          <p className="eyebrow">How it works</p>
          <h2 className="mt-4 max-w-3xl font-display text-4xl font-light leading-[1.05] tracking-tight md:text-6xl">
            From first idea to <em className="italic text-brass">booked enquiry</em> in
            three steps.
          </h2>
        </Reveal>

        <div ref={trackRef} className="relative mt-20">
          <div className="absolute bottom-7 left-7 top-7 w-px bg-line md:hidden">
            <motion.div
              className="h-full w-px origin-top bg-brass"
              style={reduce ? { scaleY: 1 } : { scaleY: scrollYProgress }}
            />
          </div>
          <div className="absolute left-[16.666%] right-[16.666%] top-7 hidden h-px bg-line md:block">
            <motion.div
              className="h-px w-full origin-left bg-brass"
              style={reduce ? { scaleX: 1 } : { scaleX: scrollYProgress }}
            />
          </div>

          <ol className="relative grid gap-12 md:grid-cols-3 md:gap-8">
            {STEPS.map((s, i) => (
              <li key={s.title}>
                <Reveal delay={i * 0.12}>
                  <div className="flex gap-6 md:flex-col md:items-center md:text-center">
                    <div className="relative z-10 grid h-14 w-14 shrink-0 place-items-center rounded-full border border-line bg-paper text-brass">
                      <s.icon size={22} />
                    </div>
                    <div>
                      <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-brass">
                        Step {i + 1}
                      </p>
                      <h3 className="mt-2 font-display text-3xl font-light tracking-tight">
                        {s.title}
                      </h3>
                      <p className="mt-3 max-w-xs text-base leading-relaxed text-stone md:mx-auto">
                        {s.text}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>

        <dl className="mt-24 grid grid-cols-2 gap-y-10 border-t border-line pt-14 md:grid-cols-4">
          {stats.map((s) => (
            <Reveal key={s.label}>
              <div>
                <dd className="font-display text-5xl font-light tracking-tight md:text-6xl">
                  <CountUp to={s.value} suffix={s.suffix} />
                </dd>
                <dt className="mt-3 max-w-[12rem] text-sm text-stone">{s.label}</dt>
              </div>
            </Reveal>
          ))}
        </dl>
      </div>
    </section>
  );
}
