"use client";

import { ContactForm } from "./ContactForm";
import { Reveal } from "./motion/Reveal";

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
            form above. We reply from the recruiting desk — no account required.
          </p>
        </Reveal>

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
            .{" "}
            <a
              href="/privacy"
              className="text-text-dim underline-offset-2 hover:text-accent hover:underline"
            >
              Privacy
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
