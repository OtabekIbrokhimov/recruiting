"use client";

import { DriverForm } from "./DriverForm";
import { Reveal, RevealItem, RevealStagger } from "./motion/Reveal";

const bullets = [
  "Valid CDL and a clean, honest experience note",
  "Phone required so a recruiter can reach you quickly",
  "Optional region so we align lanes that fit you",
];

export function Drivers() {
  return (
    <section id="drivers" className="relative scroll-mt-24 bg-bg-elevated py-20 sm:py-28">
      <div className="section-rule absolute inset-x-0 top-0" aria-hidden />
      <div className="mx-auto grid max-w-6xl gap-12 px-5 sm:px-8 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
        <div>
          <Reveal>
            <p className="font-display text-xs font-semibold tracking-[0.2em] text-accent uppercase">
              For drivers
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-text sm:text-4xl md:text-5xl">
              Ready for the next seat?
            </h2>
          </Reveal>
          <Reveal delay={0.14}>
            <p className="mt-4 max-w-md text-base leading-relaxed text-text-muted sm:text-lg">
              Leave your details. We match qualified drivers with carriers that
              need reliable people — no account required.
            </p>
          </Reveal>

          <RevealStagger className="mt-10 space-y-4" stagger={0.1} delay={0.1}>
            {bullets.map((item) => (
              <RevealItem key={item}>
                <li className="flex list-none gap-3 text-[0.95rem] text-text-muted">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent"
                    aria-hidden
                  />
                  {item}
                </li>
              </RevealItem>
            ))}
          </RevealStagger>
        </div>

        <Reveal delay={0.12} y={36} className="h-full">
          <div className="border border-border bg-surface p-6 sm:p-8">
            <h3 className="font-display text-xl font-semibold text-text">
              Driver lead form
            </h3>
            <p className="mt-2 text-sm text-text-muted">
              Required fields marked. We use this only to follow up about driving
              opportunities.
            </p>
            <div className="mt-7">
              <DriverForm />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
