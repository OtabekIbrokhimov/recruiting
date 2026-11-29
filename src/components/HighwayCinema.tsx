"use client";

import { motion, useReducedMotion } from "motion/react";

/** Sound-off “cinema” layer: moving lane dashes + horizon glow over the hero photo. */
export function HighwayCinema() {
  const reduce = useReducedMotion();

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      <div className="absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-bg via-bg/40 to-transparent" />
      <svg
        className="absolute inset-x-0 bottom-[8%] h-[38%] w-full opacity-70"
        viewBox="0 0 1200 320"
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="roadFade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#080809" stopOpacity="0" />
            <stop offset="35%" stopColor="#14131a" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#080809" stopOpacity="0.9" />
          </linearGradient>
        </defs>
        <path
          d="M0 320 L420 40 H780 L1200 320 Z"
          fill="url(#roadFade)"
        />
        <path
          d="M600 40 L560 320"
          stroke="rgba(242,238,230,0.12)"
          strokeWidth="2"
        />
        <path
          d="M600 40 L640 320"
          stroke="rgba(242,238,230,0.12)"
          strokeWidth="2"
        />
        {!reduce ? (
          <g className="lane-dash">
            {Array.from({ length: 14 }).map((_, i) => {
              const t = i / 13;
              const y = 50 + t * 250;
              const w = 6 + t * 28;
              const x = 600 - w / 2;
              return (
                <rect
                  key={i}
                  x={x}
                  y={y}
                  width={w}
                  height={10 + t * 18}
                  rx={2}
                  fill="rgba(201,166,107,0.55)"
                />
              );
            })}
          </g>
        ) : (
          <rect x={592} y={80} width={16} height={180} fill="rgba(201,166,107,0.35)" />
        )}
      </svg>
      {!reduce ? (
        <motion.div
          className="absolute left-[12%] top-[28%] h-24 w-24 rounded-full bg-[#3BA4FF]/15 blur-3xl"
          animate={{ opacity: [0.25, 0.55, 0.25], scale: [1, 1.15, 1] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        />
      ) : null}
      {!reduce ? (
        <motion.div
          className="absolute right-[18%] top-[34%] h-28 w-28 rounded-full bg-[#F07A2A]/12 blur-3xl"
          animate={{ opacity: [0.2, 0.5, 0.2], scale: [1.1, 1, 1.1] }}
          transition={{ duration: 7, repeat: Infinity, ease: "easeInOut", delay: 0.8 }}
        />
      ) : null}
    </div>
  );
}
