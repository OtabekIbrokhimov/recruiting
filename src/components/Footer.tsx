"use client";

import { Reveal } from "./motion/Reveal";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border py-10">
      <Reveal className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
        <div className="flex items-center gap-3">
          <span
            className="flex h-8 w-8 items-center justify-center border border-accent/40 bg-accent/10 font-display text-xs font-bold text-accent"
            aria-hidden
          >
            PR
          </span>
          <div>
            <p className="font-display text-sm font-semibold text-text">
              Prime Recruiting Solution
            </p>
            <p className="text-xs text-text-dim">Drivers for truck & logistics fleets</p>
          </div>
        </div>
        <p className="text-xs text-text-dim">
          © {year} Prime Recruiting Solution. All rights reserved.
        </p>
      </Reveal>
    </footer>
  );
}
