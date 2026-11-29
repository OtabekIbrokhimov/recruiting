"use client";

import { ContactForm } from "./ContactForm";
import { Reveal, RevealItem, RevealStagger } from "./motion/Reveal";

const details = [
  {
    label: "Email",
    value: "hello@primerecruiting.example",
  },
  {
    label: "Phone",
    value: "+1 (555) 010-2000",
  },
  {
    label: "Location",
    value: "City, State — USA",
  },
];

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-24 bg-bg-elevated py-20 sm:py-28">
      <div className="section-rule absolute inset-x-0 top-0" aria-hidden />
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal>
          <p className="font-display text-xs font-semibold tracking-[0.2em] text-accent uppercase">
            Contact
          </p>
        </Reveal>
        <Reveal delay={0.08}>
          <h2 className="mt-3 max-w-2xl font-display text-3xl font-bold tracking-tight text-text sm:text-4xl md:text-5xl">
            Reach the desk.
          </h2>
        </Reveal>
        <Reveal delay={0.14}>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg">
            Fleet managers: send a message below. Drivers: use the application
            form above — or contact us directly.
          </p>
        </Reveal>

        <RevealStagger
          className="mt-12 grid gap-8 border-t border-border pt-10 sm:grid-cols-3"
          stagger={0.1}
          delay={0.08}
        >
          {details.map((item) => (
            <RevealItem key={item.label}>
              <p className="text-xs tracking-[0.16em] text-text-dim uppercase">
                {item.label}
              </p>
              <p className="mt-2 text-text">
                <span className="border-b border-dashed border-accent/50">
                  {item.value}
                </span>
                <span className="mt-1 block text-xs text-text-dim">
                  Placeholder — swap when ready
                </span>
              </p>
            </RevealItem>
          ))}
        </RevealStagger>

        <Reveal delay={0.1}>
          <ContactForm />
        </Reveal>

        <Reveal delay={0.12} className="mt-10">
          <p className="text-sm text-text-muted">
            Applying as a driver?{" "}
            <a
              href="#drivers"
              className="text-accent transition-colors hover:text-accent-hover"
            >
              Use the driver form
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  );
}
