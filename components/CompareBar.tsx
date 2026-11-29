"use client";

import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { X } from "lucide-react";
import type { Venue } from "@/db/schema";
import { EASE } from "@/lib/motion";
import { MAX_COMPARE, useCompare } from "./CompareProvider";

export default function CompareBar({ venues }: { venues: Venue[] }) {
  const { ids, remove, clear, sheetOpen, setSheetOpen } = useCompare();
  const selected = ids
    .map((id) => venues.find((v) => v.id === id))
    .filter((v): v is Venue => Boolean(v));

  const visible = selected.length > 0 && !sheetOpen;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="bar"
          initial={{ y: 120, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 120, opacity: 0 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="fixed inset-x-0 bottom-4 z-40 flex justify-center px-4"
          style={{ paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          <div className="flex w-full max-w-2xl items-center gap-3 rounded-full border border-line bg-paper/90 p-2 pl-3 shadow-[0_20px_60px_rgba(28,26,23,0.18)] backdrop-blur-xl sm:gap-4">
            <div className="flex -space-x-2">
              {selected.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => remove(v.id)}
                  aria-label={"Remove " + v.name + " from comparison"}
                  className="group relative h-10 w-10 overflow-hidden rounded-full border-2 border-paper bg-sand"
                >
                  {v.images[0] && (
                    <Image src={v.images[0]} alt="" fill sizes="40px" className="object-cover" />
                  )}
                  <span className="absolute inset-0 grid place-items-center bg-ink/60 text-paper opacity-0 transition group-hover:opacity-100 group-focus-visible:opacity-100">
                    <X size={14} />
                  </span>
                </button>
              ))}
            </div>

            <p className="hidden text-sm text-stone sm:block">
              <strong className="text-ink">{selected.length}</strong> of {MAX_COMPARE} selected
            </p>

            <button
              type="button"
              onClick={clear}
              className="ml-auto text-sm font-medium text-stone transition hover:text-ink"
            >
              Clear
            </button>
            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              disabled={selected.length < 2}
              className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-paper transition hover:bg-brass disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-ink"
            >
              {selected.length < 2 ? "Pick 1 more" : "Compare"}
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
