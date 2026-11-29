"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useRef } from "react";
import { BrandLogo } from "./BrandLogo";
import { HighwayCinema } from "./HighwayCinema";
import { Magnetic } from "./motion/Magnetic";

const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imgY = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [0, 120]);
  const imgScale = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [1, 1] : [1.06, 1.14],
  );
  const contentY = useTransform(
    scrollYProgress,
    [0, 1],
    reduce ? [0, 0] : [0, 48],
  );
  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.55],
    reduce ? [1, 1] : [1, 0.15],
  );
  const logoRotate = useTransform(
    scrollYProgress,
    [0, 0.4],
    reduce ? [0, 0] : [0, -6],
  );

  return (
    <section
      id="top"
      ref={ref}
      className="hero-grain relative flex min-h-[100svh] items-end overflow-hidden"
    >
      <div className="absolute inset-0" aria-hidden>
        <motion.div className="absolute inset-0" style={{ y: imgY, scale: imgScale }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/hero-truck.jpg"
            alt=""
            className="h-[115%] w-full object-cover object-[center_40%]"
          />
        </motion.div>
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(8,8,9,0.55)_0%,rgba(8,8,9,0.35)_35%,rgba(8,8,9,0.82)_72%,rgba(8,8,9,0.98)_100%)]" />
        <motion.div
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_30%,rgba(201,166,107,0.16),transparent_55%)]"
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.6, ease }}
        />
        <HighwayCinema />
      </div>

      <motion.div
        className="relative z-10 mx-auto w-full max-w-6xl px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-32"
        style={{ y: contentY, opacity: contentOpacity }}
      >
        <motion.div
          className="flex items-center gap-4 sm:gap-5"
          initial={reduce ? false : { opacity: 0, y: 18, filter: "blur(6px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.1, ease }}
          style={{ rotate: logoRotate }}
        >
          <motion.div
            initial={reduce ? false : { scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.05 }}
          >
            <BrandLogo size="hero" />
          </motion.div>
          <div className="min-w-0">
            <motion.p
              className="font-display text-2xl font-bold tracking-tight text-text sm:text-3xl md:text-4xl"
              initial={reduce ? false : { clipPath: "inset(0 100% 0 0)" }}
              animate={{ clipPath: "inset(0 0% 0 0)" }}
              transition={{ duration: 0.9, delay: 0.2, ease }}
            >
              Prime
            </motion.p>
            <p className="mt-1 text-xs font-semibold tracking-[0.14em] text-text-muted uppercase sm:text-sm">
              <span className="text-[#3BA4FF]">Dispatch</span>
              <span className="text-text"> &amp; </span>
              <span className="text-[#F07A2A]">Recruiting</span>
            </p>
            <p className="mt-2 hidden text-[0.7rem] tracking-[0.16em] text-text/80 uppercase sm:block drop-shadow-[0_1px_8px_rgba(8,8,9,0.9)]">
              Driving opportunities. Delivering results.
            </p>
          </div>
        </motion.div>
        <motion.h1
          className="mt-6 max-w-3xl font-display text-[2.55rem] leading-[1.05] font-bold tracking-tight text-text sm:mt-8 sm:text-6xl md:text-[4.25rem]"
          initial={reduce ? false : { opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.95, delay: 0.28, ease }}
        >
          Drivers placed where fleets need them.
        </motion.h1>
        <motion.p
          className="mt-5 max-w-xl text-base leading-relaxed text-text-muted sm:text-lg"
          initial={reduce ? false : { opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.42, ease }}
        >
          We connect truck and logistics companies with qualified CDL talent —
          quietly, carefully, and with standards that travel.
        </motion.p>
        <motion.div
          className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          initial={reduce ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.55, ease }}
        >
          <Magnetic href="#companies" className="btn-primary" strength={0.32}>
            Hire drivers
          </Magnetic>
          <Magnetic href="#drivers" className="btn-ghost" strength={0.32}>
            Apply as a driver
          </Magnetic>
        </motion.div>
      </motion.div>

      <motion.div
        className="pointer-events-none absolute inset-x-0 bottom-6 z-10 hidden justify-center sm:flex"
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1, duration: 0.8 }}
        aria-hidden
      >
        <motion.span
          className="flex h-10 w-6 items-start justify-center rounded-full border border-text/25 pt-2"
          animate={reduce ? undefined : { y: [0, 4, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
        >
          <span className="h-1.5 w-1 rounded-full bg-accent" />
        </motion.span>
      </motion.div>
    </section>
  );
}
