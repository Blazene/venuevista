"use client";

import { useEffect, useMemo, useRef } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Check, Minus, X } from "lucide-react";
import type { Venue } from "@/db/schema";
import { EVENT_TYPE_LABELS, type EventType } from "@/lib/constants";
import { formatINR } from "@/lib/format";
import { openVenue } from "@/lib/events";
import { EASE } from "@/lib/motion";
import { useCompare } from "./CompareProvider";

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([type="hidden"]), select, textarea, [tabindex]:not([tabindex="-1"])';

const labelCell =
  "sticky left-0 z-10 bg-paper p-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-stone md:p-5";

export default function CompareSheet({ venues }: { venues: Venue[] }) {
  const { ids, remove, sheetOpen, setSheetOpen } = useCompare();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);

  const selected = useMemo(
    () =>
      ids
        .map((id) => venues.find((v) => v.id === id))
        .filter((v): v is Venue => Boolean(v)),
    [ids, venues]
  );

  const open = sheetOpen && selected.length >= 2;

  useEffect(() => {
    if (sheetOpen && selected.length < 2) setSheetOpen(false);
  }, [sheetOpen, selected.length, setSheetOpen]);

  useEffect(() => {
    if (!open) return;
    lastFocus.current = document.activeElement as HTMLElement | null;
    window.__lenis?.stop();
    document.body.style.overflow = "hidden";
    const t = setTimeout(() => closeRef.current?.focus(), 60);

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSheetOpen(false);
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
  }, [open, setSheetOpen]);

  const n = selected.length;
  const gridStyle = { gridTemplateColumns: "150px repeat(" + n + ", minmax(230px, 1fr))" };
  const minWidth = 150 + n * 230;

  const minPrice = Math.min(...selected.map((v) => v.pricePerDay));
  const maxCap = Math.max(...selected.map((v) => v.capacityMax));
  const amenities = useMemo(
    () => Array.from(new Set(selected.flatMap((v) => v.amenities))).sort(),
    [selected]
  );

  const enquire = (id: string) => {
    setSheetOpen(false);
    setTimeout(() => openVenue(id), 450);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div key="compare" className="fixed inset-0 z-[60]">
          <motion.div
            className="absolute inset-0 bg-ink/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            onClick={() => setSheetOpen(false)}
          />

          <motion.div
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-label="Compare venues"
            className="absolute inset-x-0 bottom-0 top-[6vh] flex flex-col rounded-t-[1.5rem] bg-paper shadow-[0_-20px_80px_rgba(28,26,23,0.3)] md:inset-x-[4vw] md:top-[8vh]"
            initial={{ y: "100%" }}
            animate={{ y: 0 }}
            exit={{ y: "100%" }}
            transition={{ duration: 0.75, ease: EASE }}
          >
            <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5 md:px-8">
              <div>
                <p className="eyebrow">Side by side</p>
                <h2 className="mt-2 font-display text-3xl font-light tracking-tight md:text-4xl">
                  Compare venues
                </h2>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={() => setSheetOpen(false)}
                aria-label="Close comparison"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-full border border-line transition hover:bg-ink hover:text-paper"
              >
                <X size={20} />
              </button>
            </div>

            <div data-lenis-prevent className="flex-1 overflow-auto overscroll-contain">
              <div style={{ minWidth }}>
                <div className="grid" style={gridStyle}>
                  <div className="sticky left-0 z-10 bg-paper" />
                  {selected.map((v, i) => (
                    <motion.div
                      key={v.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7, ease: EASE, delay: 0.3 + i * 0.1 }}
                      className="p-4 md:p-5"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-sand">
                        {v.images[0] && (
                          <Image
                            src={v.images[0]}
                            alt={v.name}
                            fill
                            sizes="300px"
                            className="object-cover"
                          />
                        )}
                        <button
                          type="button"
                          onClick={() => remove(v.id)}
                          aria-label={"Remove " + v.name}
                          className="absolute right-2 top-2 grid h-8 w-8 place-items-center rounded-full bg-paper/90 backdrop-blur transition hover:bg-ink hover:text-paper"
                        >
                          <X size={15} />
                        </button>
                      </div>
                      <h3 className="mt-4 font-display text-2xl font-light tracking-tight">
                        {v.name}
                      </h3>
                      <p className="mt-1 text-sm text-stone">
                        {v.area ? v.area + ", " : ""}
                        {v.city}
                      </p>
                    </motion.div>
                  ))}
                </div>

                <div className="grid border-t border-line" style={gridStyle}>
                  <div className={labelCell}>Price per day</div>
                  {selected.map((v) => (
                    <div key={v.id} className="p-4 md:p-5">
                      <p className="font-display text-2xl font-light">{formatINR(v.pricePerDay)}</p>
                      {v.pricePerDay === minPrice && (
                        <span className="mt-2 inline-block rounded-full bg-brass/15 px-3 py-1 text-[11px] font-semibold text-brass">
                          Lowest price
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                <div className="grid border-t border-line" style={gridStyle}>
                  <div className={labelCell}>Capacity</div>
                  {selected.map((v) => (
                    <div key={v.id} className="p-4 md:p-5">
                      <p className="font-display text-2xl font-light">
                        {v.capacityMin}–{v.capacityMax}
                      </p>
                      {v.capacityMax === maxCap && (
                        <span className="mt-2 inline-block rounded-full bg-brass/15 px-3 py-1 text-[11px] font-semibold text-brass">
                          Largest capacity
                        </span>
                      )}
                    </div>
                  ))}
                </div>

                <div className="grid border-t border-line" style={gridStyle}>
                  <div className={labelCell}>Ideal for</div>
                  {selected.map((v) => (
                    <div key={v.id} className="flex flex-wrap content-start gap-2 p-4 md:p-5">
                      {v.eventTypes.map((t) => (
                        <span
                          key={t}
                          className="rounded-full border border-line px-3 py-1 text-xs text-stone"
                        >
                          {EVENT_TYPE_LABELS[t as EventType] ?? t}
                        </span>
                      ))}
                    </div>
                  ))}
                </div>

                {amenities.map((a) => (
                  <div key={a} className="grid border-t border-line" style={gridStyle}>
                    <div className="sticky left-0 z-10 bg-paper p-4 text-sm md:p-5">{a}</div>
                    {selected.map((v) => (
                      <div key={v.id} className="p-4 md:p-5">
                        {v.amenities.includes(a) ? (
                          <span
                            className="grid h-7 w-7 place-items-center rounded-full bg-brass/15 text-brass"
                            aria-label="Included"
                          >
                            <Check size={15} />
                          </span>
                        ) : (
                          <span className="text-stone/40" aria-label="Not included">
                            <Minus size={18} />
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                ))}

                <div className="grid border-t border-line" style={gridStyle}>
                  <div className="sticky left-0 z-10 bg-paper" />
                  {selected.map((v) => (
                    <div key={v.id} className="p-4 pb-8 md:p-5 md:pb-10">
                      <button
                        type="button"
                        onClick={() => enquire(v.id)}
                        className="w-full rounded-full bg-ink px-6 py-3.5 text-sm font-semibold text-paper transition hover:bg-brass"
                      >
                        Enquire about this venue
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
