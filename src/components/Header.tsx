"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import { useEffect, useState } from "react";
import { BrandLogo } from "./BrandLogo";
import { Magnetic } from "./motion/Magnetic";

const links = [
  { href: "#companies", label: "For companies" },
  { href: "#lanes", label: "Lanes" },
  { href: "#drivers", label: "For drivers" },
  { href: "#contact", label: "Contact" },
];

function scrollToHash(href: string) {
  const id = href.replace("#", "");
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
    history.replaceState(null, "", href);
  }
}

export function Header() {
  const reduceMotion = useReducedMotion();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const reduce = !mounted || Boolean(reduceMotion);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  function onNavClick(href: string) {
    document.body.style.overflow = "";
    setOpen(false);
    // Unlock scroll, then move — fixes mobile menu hash scroll.
    requestAnimationFrame(() => scrollToHash(href));
  }

  return (
    <motion.header
      className={`fixed inset-x-0 top-0 z-50 transition-[background,border-color,backdrop-filter] duration-300 ${
        scrolled || open
          ? "border-b border-border/80 bg-bg/80 backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
      initial={false}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-[4.25rem] sm:px-8">
        <a
          href="#top"
          className="group flex items-center gap-3"
          aria-label="Prime Dispatch & Recruiting home"
          onClick={(e) => {
            e.preventDefault();
            onNavClick("#top");
          }}
        >
          <motion.span
            className="inline-flex origin-left"
            animate={scrolled && !reduce ? { scale: 0.92 } : { scale: 1 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            whileHover={reduce ? undefined : { scale: scrolled ? 0.96 : 1.04 }}
            whileTap={reduce ? undefined : { scale: 0.97 }}
          >
            <BrandLogo size="nav" />
          </motion.span>
          <motion.span
            className="hidden min-w-0 flex-col leading-tight sm:flex"
            animate={
              scrolled && !reduce
                ? { opacity: 0.92, x: -2 }
                : { opacity: 1, x: 0 }
            }
            transition={{ duration: 0.35 }}
          >
            <span className="font-display text-[0.95rem] font-semibold tracking-wide text-text">
              Prime
            </span>
            <span className="text-[0.65rem] font-semibold tracking-[0.12em] text-text-muted uppercase">
              Dispatch &amp; Recruiting
            </span>
          </motion.span>
        </a>

        <nav className="hidden items-center gap-6 lg:gap-8 md:flex" aria-label="Primary">
          {links.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="nav-link text-sm text-text-muted transition-colors hover:text-text"
              onClick={(e) => {
                e.preventDefault();
                onNavClick(link.href);
              }}
            >
              {link.label}
            </a>
          ))}
          <Magnetic href="#companies" className="btn-ghost !px-3 !py-2 text-sm" strength={0.28}>
            Hire drivers
          </Magnetic>
          <Magnetic href="#drivers" className="btn-primary !px-4 !py-2 text-sm" strength={0.3}>
            Apply
          </Magnetic>
        </nav>

        <button
          type="button"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center border border-border text-text md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">Menu</span>
          <span className="flex w-4 flex-col gap-1.5" aria-hidden>
            <span
              className={`h-px w-full bg-current transition duration-300 ${
                open ? "translate-y-[3.5px] rotate-45" : ""
              }`}
            />
            <span
              className={`h-px w-full bg-current transition duration-300 ${
                open ? "opacity-0" : ""
              }`}
            />
            <span
              className={`h-px w-full bg-current transition duration-300 ${
                open ? "-translate-y-[3.5px] -rotate-45" : ""
              }`}
            />
          </span>
        </button>
      </div>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="mobile-nav"
            className="border-t border-border bg-bg/95 px-5 py-4 backdrop-blur-md md:hidden"
            initial={reduce ? false : { height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={reduce ? undefined : { height: 0, opacity: 0 }}
            transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
          >
            <nav className="flex flex-col gap-1 overflow-hidden" aria-label="Mobile">
              {links.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className="py-3 text-base text-text-muted"
                  onClick={(e) => {
                    e.preventDefault();
                    onNavClick(link.href);
                  }}
                  initial={reduce ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.04 * i + 0.05, duration: 0.35 }}
                >
                  {link.label}
                </motion.a>
              ))}
              <a
                href="#companies"
                className="btn-ghost mt-2 text-center"
                onClick={(e) => {
                  e.preventDefault();
                  onNavClick("#companies");
                }}
              >
                Hire drivers
              </a>
              <a
                href="#drivers"
                className="btn-primary mt-2 text-center"
                onClick={(e) => {
                  e.preventDefault();
                  onNavClick("#drivers");
                }}
              >
                Apply as a driver
              </a>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </motion.header>
  );
}
