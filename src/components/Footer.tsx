"use client";

import { BrandLogo } from "./BrandLogo";
import { Reveal } from "./motion/Reveal";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border py-10">
      <Reveal
        edge="footer"
        className="mx-auto flex max-w-6xl flex-col gap-6 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8"
      >
        <div className="flex items-center gap-3">
          <BrandLogo size="footer" />
          <div>
            <p className="font-display text-sm font-semibold text-text">
              Prime Dispatch &amp; Recruiting
            </p>
            <p className="text-xs text-text-dim">
              Driving opportunities. Delivering results.
            </p>
          </div>
        </div>
        <div className="flex flex-col gap-2 sm:items-end">
          <a
            href="/privacy"
            className="text-xs text-text-dim hover:text-accent"
          >
            Privacy
          </a>
          <p className="text-xs text-text-dim">
            © {year} Prime Dispatch &amp; Recruiting. All rights reserved.
          </p>
        </div>
      </Reveal>
    </footer>
  );
}
