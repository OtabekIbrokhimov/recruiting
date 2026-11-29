"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { Reveal } from "./motion/Reveal";

const scenes = [
  {
    id: "otr",
    label: "OTR",
    title: "Long haul that earns its keep.",
    body: "Cross-country lanes, night miles, and drivers who treat the schedule like a promise.",
    tone: "#3BA4FF",
  },
  {
    id: "regional",
    label: "Regional",
    title: "Home most nights — still real freight.",
    body: "Dedicated corridors and predictable turns for fleets that need coverage without chaos.",
    tone: "#c9a66b",
  },
  {
    id: "local",
    label: "Local",
    title: "Last mile, first call.",
    body: "Dock-to-dock rhythm, same-day windows, and operators who know the yard.",
    tone: "#F07A2A",
  },
];

export function LaneStory() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const lineY = useTransform(scrollYProgress, [0.1, 0.9], ["0%", "100%"]);

  return (
    <section
      id="lanes"
      ref={ref}
      className="relative scroll-mt-24 overflow-hidden py-20 sm:py-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,_rgba(201,166,107,0.06),_transparent_60%)]" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="font-display text-xs font-semibold tracking-[0.2em] text-accent uppercase">
            Lane story
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-text sm:text-4xl md:text-5xl">
            From coast runs to city docks.
          </h2>
        </Reveal>
        <Reveal delay={0.14}>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg">
            Scroll the road — three ways we place drivers where freight actually
            moves.
          </p>
        </Reveal>

        <div className="relative mt-16 grid gap-0 md:grid-cols-[72px_1fr]">
          <div className="relative mx-auto hidden w-px bg-border md:block" aria-hidden>
            {!reduce ? (
              <motion.span
                className="absolute left-1/2 top-0 h-24 w-1 -translate-x-1/2 rounded-full bg-accent"
                style={{ top: lineY }}
              />
            ) : null}
          </div>
          <ol className="space-y-10 md:space-y-16">
            {scenes.map((scene, i) => (
              <motion.li
                key={scene.id}
                className="relative border-l border-border pl-6 md:border-l-0 md:pl-0"
                initial={reduce ? false : { opacity: 0, x: 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                <div className="flex flex-wrap items-baseline gap-3">
                  <span
                    className="font-display text-xs font-bold tracking-[0.2em] uppercase"
                    style={{ color: scene.tone }}
                  >
                    {scene.label}
                  </span>
                  <span className="text-xs text-text-dim">0{i + 1}</span>
                </div>
                <h3 className="mt-3 max-w-xl font-display text-2xl font-semibold tracking-tight text-text sm:text-3xl">
                  {scene.title}
                </h3>
                <p className="mt-3 max-w-lg text-base leading-relaxed text-text-muted">
                  {scene.body}
                </p>
                <svg
                  className="mt-6 h-10 w-full max-w-md overflow-visible text-border"
                  viewBox="0 0 400 40"
                  aria-hidden
                >
                  <motion.path
                    d="M0 20 H400"
                    stroke="currentColor"
                    strokeWidth="1"
                    fill="none"
                  />
                  <motion.path
                    d="M0 20 H400"
                    stroke={scene.tone}
                    strokeWidth="2"
                    strokeDasharray="10 14"
                    fill="none"
                    initial={reduce ? false : { strokeDashoffset: 80 }}
                    whileInView={reduce ? undefined : { strokeDashoffset: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.4, ease: "easeOut" }}
                  />
                </svg>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
