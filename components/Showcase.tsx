"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useState } from "react";
import type { Project } from "@/content/types";

const INTERVAL = 4200;

/** Jendela di hero yang bergantian menampilkan aplikasi. Berhenti begitu pengunjung memilih sendiri. */
export function Showcase({ projects, label }: { projects: Project[]; label: string }) {
  const [active, setActive] = useState(0);
  const [auto, setAuto] = useState(true);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  const current = projects[active];

  useEffect(() => {
    if (!auto || paused || reduced) return;
    const timer = setTimeout(() => setActive((i) => (i + 1) % projects.length), INTERVAL);
    return () => clearTimeout(timer);
  }, [active, auto, paused, reduced, projects.length]);

  return (
    <div
      role="group"
      aria-label={label}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-panel">
        <AnimatePresence initial={false}>
          <motion.div
            key={current.slug}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.45 }}
          >
            <Image
              src={current.shots[0].src}
              alt={current.shots[0].alt}
              fill
              priority={active === 0}
              sizes="(min-width: 1024px) 52vw, 92vw"
              className="object-cover object-top"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="mt-3 flex flex-wrap gap-x-1 gap-y-1">
        {projects.map((p, i) => (
          <button
            key={p.slug}
            type="button"
            aria-pressed={i === active}
            onClick={() => {
              setActive(i);
              setAuto(false);
            }}
            className="rounded-md px-2.5 py-2 text-sm text-moss transition-colors hover:text-bone aria-pressed:bg-panel aria-pressed:text-lime"
          >
            {p.name}
          </button>
        ))}
      </div>
    </div>
  );
}
