"use client";

import { Reveal, RevealItem, RevealStagger } from "./motion/Reveal";

const signals = [
  {
    title: "Road-first recruiting",
    body: "We hire for real lanes — OTR, regional, and local — not generic job-board noise.",
  },
  {
    title: "Clear introductions",
    body: "Fleets get screened drivers. Drivers get a human follow-up, not an automated dead end.",
  },
  {
    title: "Standards that travel",
    body: "Reliability, honesty on experience, and respect for both sides of the desk.",
  },
];

export function About() {
  return (
    <section id="about" className="relative scroll-mt-24 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-3xl">
          <Reveal>
            <p className="font-display text-xs font-semibold tracking-[0.2em] text-accent uppercase">
              About
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-text sm:text-4xl md:text-5xl">
              Recruiting with road sense.
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-5 text-base leading-relaxed text-text-muted sm:text-lg">
              Prime Dispatch &amp; Recruiting is built for the trucking and
              logistics world. We place drivers with companies that need
              dependable talent — and we treat both sides with the same
              standard: clarity, speed, and respect for the work.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 text-base leading-relaxed text-text-muted sm:text-lg">
              Driving opportunities. Delivering results. — for fleets that need
              coverage and drivers ready for the next lane.
            </p>
          </Reveal>
        </div>

        <RevealStagger
          className="mt-14 grid gap-8 border-t border-border pt-12 md:grid-cols-3"
          stagger={0.1}
          delay={0.05}
        >
          {signals.map((item) => (
            <RevealItem key={item.title}>
              <h3 className="font-display text-lg font-semibold text-text">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">
                {item.body}
              </p>
            </RevealItem>
          ))}
        </RevealStagger>
      </div>
    </section>
  );
}
