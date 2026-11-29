"use client";

import { Reveal } from "./motion/Reveal";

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
              Prime Recruiting Solution is a recruiting service built for the
              trucking and logistics world. We place drivers with companies that
              need dependable talent — and we treat both sides with the same
              standard: clarity, speed, and respect for the work.
            </p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-4 text-base leading-relaxed text-text-muted sm:text-lg">
              Until our official mark arrives, the{" "}
              <span className="text-text">PR</span> monogram stands in for the
              brand. The promise does not wait on the logo.
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
