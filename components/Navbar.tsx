"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X } from "lucide-react";
import { scrollToId, scrollToTop } from "@/lib/scroll";
import { EASE } from "@/lib/motion";

const links = [
  { label: "Occasions", id: "categories" },
  { label: "Venues", id: "explore" },
  { label: "Pricing", id: "pricing" },
  { label: "How it works", id: "how" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    window.__lenis?.stop();
    document.body.style.overflow = "hidden";
    return () => {
      window.__lenis?.start();
      document.body.style.overflow = "";
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    setTimeout(() => scrollToId(id), open ? 250 : 0);
  };

  const solid = scrolled || open;

  return (
    <>
      <header
        className={
          "fixed inset-x-0 top-0 z-50 transition-all duration-500 " +
          (solid
            ? "border-b border-line bg-paper/80 text-ink backdrop-blur-xl"
            : "border-b border-transparent text-paper")
        }
      >
        <nav className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-6 md:px-10">
          <button
            type="button"
            onClick={() => {
              setOpen(false);
              scrollToTop();
            }}
            className="font-display text-2xl font-light tracking-tight"
            aria-label="VenueVista home"
          >
            Venue<em className="italic">Vista</em>
            <span className="text-brass">.</span>
          </button>

          <ul className="hidden items-center gap-9 md:flex">
            {links.map((l) => (
              <li key={l.id}>
                <button
                  type="button"
                  onClick={() => go(l.id)}
                  className="group relative text-sm font-medium"
                >
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-brass transition-transform duration-500 group-hover:scale-x-100" />
                </button>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => go("enquire")}
              className={
                "hidden rounded-full px-6 py-2.5 text-sm font-semibold transition md:inline-block " +
                (solid
                  ? "bg-ink text-paper hover:bg-brass"
                  : "border border-paper/40 text-paper hover:bg-paper hover:text-ink")
              }
            >
              Enquire now
            </button>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              className="grid h-10 w-10 place-items-center md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-paper px-6 pt-28 md:hidden"
          >
            <ul className="space-y-2">
              {links.map((l, i) => (
                <motion.li
                  key={l.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: EASE, delay: 0.08 * i }}
                >
                  <button
                    type="button"
                    onClick={() => go(l.id)}
                    className="w-full border-b border-line py-4 text-left font-display text-4xl font-light"
                  >
                    {l.label}
                  </button>
                </motion.li>
              ))}
            </ul>
            <button
              type="button"
              onClick={() => go("enquire")}
              className="mt-10 w-full rounded-full bg-ink py-4 text-sm font-semibold text-paper"
            >
              Enquire now
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
