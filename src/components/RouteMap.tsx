"use client";

import {
  motion,
  useReducedMotion,
} from "motion/react";
import { useState } from "react";
import { Reveal } from "./motion/Reveal";

const regions = [
  {
    id: "midwest",
    label: "Midwest",
    hint: "Chicago · KC · Indianapolis",
    d: "M210 95 L265 90 L280 140 L240 165 L195 150 Z",
  },
  {
    id: "southeast",
    label: "Southeast",
    hint: "Atlanta · Charlotte · Jacksonville",
    d: "M280 150 L330 145 L345 205 L300 220 L265 190 Z",
  },
  {
    id: "southwest",
    label: "Southwest",
    hint: "Dallas · Phoenix · El Paso",
    d: "M140 160 L195 155 L210 210 L155 230 L125 195 Z",
  },
  {
    id: "west",
    label: "West Coast",
    hint: "LA · Oakland · Seattle corridors",
    d: "M70 80 L120 75 L135 180 L85 200 L55 140 Z",
  },
  {
    id: "northeast",
    label: "Northeast",
    hint: "NY · Philly · Boston lanes",
    d: "M300 70 L345 65 L355 120 L315 130 L290 100 Z",
  },
];

const routes = [
  "M90 120 C160 100, 220 110, 300 90",
  "M150 190 C210 170, 250 160, 310 180",
  "M100 160 C180 140, 240 130, 320 100",
];

export function RouteMap() {
  const reduce = useReducedMotion();
  const [active, setActive] = useState(regions[0]!.id);
  const current = regions.find((r) => r.id === active) ?? regions[0]!;

  return (
    <section id="routes" className="relative scroll-mt-24 bg-bg-elevated py-20 sm:py-28">
      <div className="section-rule absolute inset-x-0 top-0" aria-hidden />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="font-display text-xs font-semibold tracking-[0.2em] text-accent uppercase">
            Coverage feel
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-text sm:text-4xl md:text-5xl">
            Lanes that look like America.
          </h2>
        </Reveal>
        <Reveal delay={0.14}>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg">
            Tap or select a region — we recruit for the corridors fleets actually
            run.
          </p>
        </Reveal>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <Reveal delay={0.1} className="relative">
            <svg
              viewBox="0 0 400 260"
              className="h-auto w-full"
              role="img"
              aria-label="Stylized United States coverage map"
            >
              <rect width="400" height="260" fill="#0c0c0e" rx="4" />
              {routes.map((d, i) => (
                <motion.path
                  key={d}
                  d={d}
                  fill="none"
                  stroke="rgba(201,166,107,0.35)"
                  strokeWidth="1.5"
                  strokeDasharray="6 10"
                  initial={reduce ? false : { pathLength: 0, opacity: 0 }}
                  whileInView={{ pathLength: 1, opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.6, delay: 0.15 * i, ease: "easeInOut" }}
                />
              ))}
              {regions.map((region) => {
                const on = active === region.id;
                return (
                  <motion.path
                    key={region.id}
                    d={region.d}
                    fill={on ? "rgba(201,166,107,0.28)" : "rgba(42,41,38,0.9)"}
                    stroke={on ? "#c9a66b" : "rgba(154,148,138,0.35)"}
                    strokeWidth={on ? 2 : 1}
                    className="cursor-pointer"
                    onMouseEnter={() => setActive(region.id)}
                    onFocus={() => setActive(region.id)}
                    tabIndex={0}
                    role="button"
                    aria-pressed={on}
                    aria-label={region.label}
                    whileHover={reduce ? undefined : { scale: 1.02 }}
                    style={{ transformOrigin: "center", transformBox: "fill-box" }}
                  />
                );
              })}
              {!reduce
                ? [
                    { cx: [90, 300], cy: [120, 90] },
                    { cx: [150, 310], cy: [190, 180] },
                    { cx: [100, 320], cy: [160, 100] },
                  ].map((dot, i) => (
                    <motion.circle
                      key={`dot-${i}`}
                      r="3.5"
                      fill="#F07A2A"
                      initial={{ cx: dot.cx[0], cy: dot.cy[0], opacity: 0.85 }}
                      animate={{
                        cx: [dot.cx[0], dot.cx[1], dot.cx[0]],
                        cy: [dot.cy[0], dot.cy[1], dot.cy[0]],
                        opacity: [0.4, 1, 0.4],
                      }}
                      transition={{
                        duration: 5 + i,
                        repeat: Infinity,
                        ease: "easeInOut",
                        delay: i * 0.7,
                      }}
                    />
                  ))
                : null}
            </svg>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="font-display text-xs font-semibold tracking-[0.18em] text-accent uppercase">
              Active corridor
            </p>
            <AnimateLabel label={current.label} hint={current.hint} />
            <ul className="mt-8 space-y-2">
              {regions.map((region) => (
                <li key={region.id}>
                  <button
                    type="button"
                    onClick={() => setActive(region.id)}
                    className={`w-full border-l-2 px-3 py-2 text-left text-sm transition ${
                      active === region.id
                        ? "border-accent text-text"
                        : "border-transparent text-text-muted hover:text-text"
                    }`}
                  >
                    {region.label}
                  </button>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function AnimateLabel({ label, hint }: { label: string; hint: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      key={label}
      initial={reduce ? false : { opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    >
      <h3 className="mt-3 font-display text-3xl font-bold tracking-tight text-text">
        {label}
      </h3>
      <p className="mt-2 text-text-muted">{hint}</p>
    </motion.div>
  );
}
