"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import { useState } from "react";
import { Magnetic } from "./motion/Magnetic";
import { Reveal, RevealItem, RevealStagger } from "./motion/Reveal";

const points = [
  {
    title: "CDL-ready talent",
    body: "We focus on drivers who can step into real lanes — Class A and experienced operators screened for reliability, not résumé volume.",
  },
  {
    title: "A process that respects your fleet",
    body: "Share the roles and lanes you need. We shortlist, confirm interest, and introduce candidates you can actually use.",
  },
  {
    title: "Built for carriers & logistics",
    body: "Regional, dedicated, and long-haul hiring without the noise of a public job board. One partner. Clear follow-through.",
  },
];

export function Companies() {
  const reduce = useReducedMotion();
  const [covered, setCovered] = useState(false);

  return (
    <section id="companies" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="font-display text-xs font-semibold tracking-[0.2em] text-accent uppercase">
            For companies
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-text sm:text-4xl md:text-5xl">
            The drivers your operation can count on.
          </h2>
        </Reveal>
        <Reveal delay={0.14}>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-muted sm:text-lg">
            Prime Dispatch &amp; Recruiting supplies qualified drivers to truck and
            logistics companies that need people who show up ready for the road.
          </p>
        </Reveal>

        <Reveal delay={0.12} className="mt-12">
          <div
            className="relative overflow-hidden border border-border bg-bg-elevated"
            onMouseEnter={() => setCovered(true)}
            onMouseLeave={() => setCovered(false)}
          >
            <div className="flex items-center justify-between border-b border-border px-5 py-3 sm:px-6">
              <p className="font-display text-xs font-semibold tracking-[0.16em] text-text-dim uppercase">
                Coverage
              </p>
              <p className="text-xs text-text-muted">
                Tap or hover to see the flip
              </p>
            </div>
            <button
              type="button"
              className="grid min-h-[180px] w-full place-items-center px-6 py-10 text-left sm:min-h-[200px]"
              onClick={() => setCovered((v) => !v)}
              aria-pressed={covered}
            >
              <AnimatePresence mode="wait">
                {!covered ? (
                  <motion.div
                    key="empty"
                    className="w-full max-w-md text-center"
                    initial={reduce ? false : { opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={reduce ? undefined : { opacity: 0, y: -10 }}
                    transition={{ duration: 0.35 }}
                  >
                    <svg
                      className="mx-auto mb-4 text-text-dim"
                      width="72"
                      height="36"
                      viewBox="0 0 72 36"
                      fill="none"
                      aria-hidden
                    >
                      <rect x="4" y="10" width="40" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
                      <path d="M48 14h10l6 6v6H48V14z" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 3" />
                      <circle cx="16" cy="28" r="3" stroke="currentColor" strokeWidth="1.5" />
                      <circle cx="56" cy="28" r="3" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                    <p className="font-display text-2xl font-semibold text-text-muted sm:text-3xl">
                      Empty seat
                    </p>
                    <p className="mt-2 text-sm text-text-dim">
                      Open lane. Clock ticking on coverage.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="covered"
                    className="w-full max-w-md text-center"
                    initial={reduce ? false : { opacity: 0, y: 12, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={reduce ? undefined : { opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <svg
                      className="mx-auto mb-4 text-accent"
                      width="72"
                      height="36"
                      viewBox="0 0 72 36"
                      fill="none"
                      aria-hidden
                    >
                      <rect x="4" y="10" width="40" height="14" rx="2" stroke="currentColor" strokeWidth="1.5" />
                      <path d="M48 14h10l6 6v6H48V14z" stroke="currentColor" strokeWidth="1.5" />
                      <circle cx="16" cy="28" r="3" fill="currentColor" />
                      <circle cx="56" cy="28" r="3" fill="currentColor" />
                    </svg>
                    <p className="font-display text-2xl font-semibold text-accent sm:text-3xl">
                      Lane covered
                    </p>
                    <p className="mt-2 text-sm text-text-muted">
                      Driver matched. Freight moves.
                    </p>
                    {!reduce ? (
                      <motion.div
                        className="mx-auto mt-5 h-px w-40 bg-gradient-to-r from-transparent via-accent to-transparent"
                        initial={{ scaleX: 0 }}
                        animate={{ scaleX: 1 }}
                        transition={{ duration: 0.6 }}
                      />
                    ) : null}
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        </Reveal>

        <RevealStagger
          className="mt-14 grid gap-10 border-t border-border pt-12 md:grid-cols-3 md:gap-8"
          stagger={0.12}
          delay={0.05}
        >
          {points.map((point, i) => (
            <RevealItem key={point.title} className="relative">
              <span className="font-display text-sm tracking-widest text-accent/70">
                0{i + 1}
              </span>
              <h3 className="mt-3 font-display text-xl font-semibold text-text">
                {point.title}
              </h3>
              <p className="mt-3 text-[0.95rem] leading-relaxed text-text-muted">
                {point.body}
              </p>
            </RevealItem>
          ))}
        </RevealStagger>

        <Reveal delay={0.1} className="mt-14">
          <div className="flex flex-col items-start gap-4 border border-border bg-bg-elevated px-6 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8">
            <p className="max-w-xl text-text-muted">
              Tell us what your fleet needs — equipment, lanes, and start windows.
              We&apos;ll respond with a clear next step.
            </p>
            <Magnetic
              href="#contact"
              className="btn-primary shrink-0 whitespace-nowrap"
              strength={0.26}
            >
              Talk to recruiting
            </Magnetic>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
