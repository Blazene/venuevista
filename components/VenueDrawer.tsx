"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Check, MapPin, Users, X } from "lucide-react";
import type { Venue } from "@/db/schema";
import { EVENT_TYPE_LABELS, type EventType } from "@/lib/constants";
import { formatINR } from "@/lib/format";
import { EASE } from "@/lib/motion";
import EnquiryForm from "./EnquiryForm";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([tabindex="-1"]):not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])';

export default function VenueDrawer({ venues }: { venues: Venue[] }) {
  const [openId, setOpenId] = useState<string | null>(null);
  const [idx, setIdx] = useState(0);
  const panelRef = useRef<HTMLElement>(null);
  const formRef = useRef<HTMLDivElement>(null);
  const closeBtn = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const venue = venues.find((v) => v.id === openId) ?? null;
  const open = openId !== null;
  const close = useCallback(() => setOpenId(null), []);

  useEffect(() => {
    const onOpen = (e: Event) => {
      const id = (e as CustomEvent<{ id: string }>).detail?.id;
      if (!id) return;
      lastFocus.current = document.activeElement as HTMLElement | null;
      setIdx(0);
      setOpenId(id);
    };
    window.addEventListener("vv:open", onOpen);
    return () => window.removeEventListener("vv:open", onOpen);
  }, []);

  useEffect(() => {
    if (!open) return;
    window.__lenis?.stop();
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => closeBtn.current?.focus(), 60);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        close();
        return;
      }
      if (e.key !== "Tab" || !panelRef.current) return;
      const nodes = Array.from(
        panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE)
      ).filter((n) => n.offsetParent !== null);
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);

    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
      window.__lenis?.start();
      document.body.style.overflow = "";
      lastFocus.current?.focus();
    };
  }, [open, close]);

  const step = (dir: 1 | -1) => {
    if (!venue) return;
    const n = venue.images.length;
    setIdx((i) => (i + dir + n) % n);
  };

  const goToForm = () =>
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <AnimatePresence>
      {venue && (
        <motion.div key="drawer" className="fixed inset-0 z-[60]">
          <motion.div
            className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={close}
          />

          <motion.aside
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label={venue.name}
            className="absolute inset-y-0 right-0 flex w-full flex-col bg-paper shadow-[0_0_80px_rgba(28,26,23,0.35)] md:w-[min(680px,92vw)]"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.75, ease: EASE }}
          >
            <button
              ref={closeBtn}
              type="button"
              onClick={close}
              aria-label="Close venue details"
              className="absolute right-4 top-4 z-20 grid h-11 w-11 place-items-center rounded-full bg-paper/90 backdrop-blur transition hover:bg-ink hover:text-paper"
            >
              <X size={20} />
            </button>

            <div data-lenis-prevent className="flex-1 overflow-y-auto overscroll-contain">
              <div className="relative aspect-[4/3] overflow-hidden bg-sand">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={idx}
                    className="absolute inset-0"
                    initial={{ opacity: 0, scale: 1.05 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.8, ease: EASE }}
                  >
                    <Image
                      src={venue.images[idx]}
                      alt={venue.name + " photo " + (idx + 1)}
                      fill
                      sizes="(min-width: 768px) 680px, 100vw"
                      priority
                      className="object-cover"
                    />
                  </motion.div>
                </AnimatePresence>

                {venue.images.length > 1 && (
                  <>
                    <div className="absolute inset-x-4 top-1/2 flex -translate-y-1/2 justify-between">
                      <button
                        type="button"
                        onClick={() => step(-1)}
                        aria-label="Previous photo"
                        className="grid h-11 w-11 place-items-center rounded-full bg-paper/85 backdrop-blur transition hover:bg-paper"
                      >
                        <ArrowLeft size={18} />
                      </button>
                      <button
                        type="button"
                        onClick={() => step(1)}
                        aria-label="Next photo"
                        className="grid h-11 w-11 place-items-center rounded-full bg-paper/85 backdrop-blur transition hover:bg-paper"
                      >
                        <ArrowRight size={18} />
                      </button>
                    </div>
                    <span className="absolute bottom-4 left-4 rounded-full bg-ink/60 px-3 py-1 text-xs font-medium text-paper backdrop-blur">
                      {idx + 1} / {venue.images.length}
                    </span>
                  </>
                )}
              </div>

              {venue.images.length > 1 && (
                <div className="grid grid-cols-4 gap-2 px-6 pt-3 md:px-10">
                  {venue.images.map((src, i) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setIdx(i)}
                      aria-label={"Show photo " + (i + 1)}
                      aria-current={i === idx}
                      className={
                        "relative aspect-[4/3] overflow-hidden rounded-xl border-2 transition " +
                        (i === idx
                          ? "border-brass"
                          : "border-transparent opacity-60 hover:opacity-100")
                      }
                    >
                      <Image src={src} alt="" fill sizes="120px" className="object-cover" />
                    </button>
                  ))}
                </div>
              )}

              <div className="px-6 pb-10 pt-8 md:px-10">
                <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-brass">
                  <MapPin size={13} />
                  {venue.area ? venue.area + ", " : ""}
                  {venue.city}
                </p>
                <h2 className="mt-3 font-display text-4xl font-light leading-[1.05] tracking-tight md:text-5xl">
                  {venue.name}
                </h2>
                <p className="mt-2 font-display text-xl font-light italic text-stone">
                  {venue.tagline}
                </p>
                <p className="mt-6 text-base leading-relaxed text-stone">{venue.description}</p>

                <dl className="mt-8 grid grid-cols-2 gap-px overflow-hidden rounded-[1.25rem] border border-line bg-line">
                  <div className="bg-paper p-5">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone">
                      Capacity
                    </dt>
                    <dd className="mt-2 flex items-center gap-2 font-display text-2xl font-light">
                      <Users size={18} className="text-brass" />
                      {venue.capacityMin}–{venue.capacityMax}
                    </dd>
                  </div>
                  <div className="bg-paper p-5">
                    <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-stone">
                      Starting from
                    </dt>
                    <dd className="mt-2 font-display text-2xl font-light">
                      {formatINR(venue.pricePerDay)}
                      <span className="text-sm text-stone"> / day</span>
                    </dd>
                  </div>
                </dl>

                <h3 className="mt-10 text-[11px] font-semibold uppercase tracking-[0.18em] text-stone">
                  Ideal for
                </h3>
                <div className="mt-3 flex flex-wrap gap-2">
                  {venue.eventTypes.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-line px-4 py-1.5 text-sm"
                    >
                      {EVENT_TYPE_LABELS[t as EventType] ?? t}
                    </span>
                  ))}
                </div>

                <h3 className="mt-10 text-[11px] font-semibold uppercase tracking-[0.18em] text-stone">
                  Amenities
                </h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2">
                  {venue.amenities.map((a) => (
                    <li key={a} className="flex items-center gap-3 text-sm">
                      <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-brass/15 text-brass">
                        <Check size={13} />
                      </span>
                      {a}
                    </li>
                  ))}
                </ul>
              </div>

              <div
                ref={formRef}
                className="scroll-mt-4 border-t border-line bg-sand px-6 py-10 md:px-10"
              >
                <p className="eyebrow">Enquire</p>
                <h3 className="mt-3 font-display text-3xl font-light tracking-tight">
                  Check availability at {venue.name}
                </h3>
                <div className="mt-8">
                  <EnquiryForm
                    key={venue.id}
                    venues={venues.map((v) => ({ id: v.id, name: v.name }))}
                    lockedVenueId={venue.id}
                    defaultEventType={venue.eventTypes[0]}
                  />
                </div>
              </div>
            </div>

            <div className="flex items-center justify-between gap-4 border-t border-line bg-paper px-6 py-4 md:px-10">
              <p className="text-sm text-stone">
                From <strong className="text-ink">{formatINR(venue.pricePerDay)}</strong> / day
              </p>
              <button
                type="button"
                onClick={goToForm}
                className="rounded-full bg-ink px-7 py-3 text-sm font-semibold text-paper transition hover:bg-brass"
              >
                Enquire about this venue
              </button>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
