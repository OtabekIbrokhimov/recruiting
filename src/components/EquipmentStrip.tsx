"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useEffect, useState, useRef } from "react";

const gear = [
  { id: "van", label: "Dry van", icon: VanIcon },
  { id: "reefer", label: "Reefer", icon: ReeferIcon },
  { id: "flat", label: "Flatbed", icon: FlatIcon },
  { id: "tanker", label: "Tanker", icon: TankerIcon },
];

export function EquipmentStrip() {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  const [wide, setWide] = useState(false);
  useEffect(() => {
    setMounted(true);
    const mq = window.matchMedia("(min-width: 768px)");
    const apply = () => setWide(mq.matches);
    apply();
    mq.addEventListener("change", apply);
    return () => mq.removeEventListener("change", apply);
  }, []);
  const reduce = !mounted || Boolean(reduceMotion);
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    reduce || !wide ? [0, 0] : [24, -24],
  );

  return (
    <section
      ref={ref}
      className="relative overflow-x-hidden border-y border-border bg-bg-elevated/60 py-10"
      aria-label="Equipment we recruit for"
    >
      <motion.div
        className="mx-auto flex max-w-6xl flex-wrap items-center justify-center gap-x-8 gap-y-5 px-5 sm:justify-between sm:px-8"
        style={{ x }}
      >
        {gear.map((item, i) => (
          <motion.div
            key={item.id}
            className="flex items-center gap-3 text-text-muted"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.08 * i, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="text-accent">
              <item.icon />
            </span>
            <span className="font-display text-sm font-semibold tracking-wide text-text">
              {item.label}
            </span>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

function VanIcon() {
  return (
    <svg width="36" height="20" viewBox="0 0 36 20" fill="none" aria-hidden>
      <rect x="2" y="6" width="24" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M26 9h5l3 4v3h-8V9z" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="9" cy="16.5" r="2" fill="currentColor" />
      <circle cx="28" cy="16.5" r="2" fill="currentColor" />
    </svg>
  );
}

function ReeferIcon() {
  return (
    <svg width="36" height="20" viewBox="0 0 36 20" fill="none" aria-hidden>
      <rect x="2" y="5" width="22" height="11" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8 8v5M12 8v5M16 8v5" stroke="currentColor" strokeWidth="1.2" />
      <path d="M24 8h5l3 4v4h-8V8z" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="9" cy="16.5" r="2" fill="currentColor" />
      <circle cx="28" cy="16.5" r="2" fill="currentColor" />
    </svg>
  );
}

function FlatIcon() {
  return (
    <svg width="36" height="20" viewBox="0 0 36 20" fill="none" aria-hidden>
      <path d="M3 12h20l5-4h5v8H3v-4z" stroke="currentColor" strokeWidth="1.5" fill="none" />
      <circle cx="10" cy="16.5" r="2" fill="currentColor" />
      <circle cx="28" cy="16.5" r="2" fill="currentColor" />
    </svg>
  );
}

function TankerIcon() {
  return (
    <svg width="36" height="20" viewBox="0 0 36 20" fill="none" aria-hidden>
      <ellipse cx="14" cy="11" rx="11" ry="5" stroke="currentColor" strokeWidth="1.5" />
      <path d="M25 9h5l3 3v4h-8V9z" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="10" cy="16.5" r="2" fill="currentColor" />
      <circle cx="28" cy="16.5" r="2" fill="currentColor" />
    </svg>
  );
}
