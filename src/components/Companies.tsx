"use client";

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
