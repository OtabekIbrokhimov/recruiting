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

        <div className="relative mt-16">
          <div
            className="pointer-events-none absolute top-0 bottom-0 left-[11px] hidden w-px bg-border md:block"
            aria-hidden
          >
            {!reduce ? (
              <motion.span
                className="absolute left-1/2 h-20 w-1 -translate-x-1/2 rounded-full bg-accent"
                style={{ top: lineY }}
              />
            ) : null}
          </div>
          <ol className="space-y-10 md:space-y-14">
            {scenes.map((scene, i) => (
              <motion.li
                key={scene.id}
                className="relative grid gap-6 border-l border-border pl-6 md:grid-cols-[1fr_0.85fr] md:border-l-0 md:gap-10 md:pl-10"
                initial={reduce ? false : { opacity: 0, x: 28 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.45 }}
                transition={{ duration: 0.7, delay: i * 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                <div>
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
                </div>
                <div
                  className="relative overflow-hidden border border-border bg-bg-elevated/80 p-5"
                  aria-hidden
                >
                  <svg className="h-24 w-full" viewBox="0 0 320 96" fill="none">
                    <path
                      d="M0 70 H320"
                      stroke="rgba(42,41,38,1)"
                      strokeWidth="8"
                    />
                    <motion.path
                      d="M0 70 H320"
                      stroke={scene.tone}
                      strokeWidth="2"
                      strokeDasharray="12 16"
                      initial={reduce ? false : { strokeDashoffset: 120 }}
                      whileInView={reduce ? undefined : { strokeDashoffset: 0 }}
                      viewport={{ once: true }}
                      transition={{ duration: 1.4, ease: "easeOut" }}
                    />
                    <rect
                      x="40"
                      y="28"
                      width="70"
                      height="28"
                      rx="3"
                      stroke={scene.tone}
                      strokeWidth="1.5"
                      fill="rgba(8,8,9,0.6)"
                    />
                    <path
                      d="M110 34h18l12 12v16h-30V34z"
                      stroke={scene.tone}
                      strokeWidth="1.5"
                      fill="rgba(8,8,9,0.6)"
                    />
                    <circle cx="58" cy="64" r="5" fill={scene.tone} />
                    <circle cx="128" cy="64" r="5" fill={scene.tone} />
                  </svg>
                  <p className="mt-2 text-xs tracking-[0.14em] text-text-dim uppercase">
                    {scene.label} corridor
                  </p>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
