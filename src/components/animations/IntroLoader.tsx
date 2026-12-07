"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

const EASE = [0.16, 1, 0.3, 1] as const;
const NAME = "SABREENA KHAN";

export default function IntroLoader() {
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (reduce) {
      setDone(true);
      return;
    }
    const start = performance.now();
    const dur = 2300;
    let raf: number;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / dur);
      // ease progress so it feels mechanical
      setProgress(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) raf = requestAnimationFrame(tick);
      else {
        setTimeout(() => setDone(true), 950);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [reduce]);

  useEffect(() => {
    document.body.style.overflow = done ? "" : "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, [done]);

  if (reduce) return null;

  return (
    <AnimatePresence>
      {!done && (
        <motion.div
          className="fixed inset-0 z-[300] flex flex-col items-center justify-center bg-ink"
          exit={{ y: "-100%" }}
          transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
        >
          {/* ambient glows */}
          <div
            aria-hidden
            className="pointer-events-none absolute left-1/2 top-1/2 h-[30rem] w-[30rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[120px]"
          />
          <div
            aria-hidden
            className="pointer-events-none absolute bottom-0 right-0 h-72 w-72 rounded-full bg-secondary/10 blur-[100px]"
          />

          {/* monogram stage */}
          <div className="relative flex h-32 w-32 items-center justify-center md:h-36 md:w-36">
            {/* orbiting dashed ring */}
            <motion.svg
              viewBox="0 0 100 100"
              className="absolute inset-0 h-full w-full"
              animate={{ rotate: 360 }}
              transition={{ duration: 8, repeat: Infinity, ease: "linear" }}
            >
              <circle
                cx="50"
                cy="50"
                r="47"
                fill="none"
                stroke="rgba(167,139,250,0.35)"
                strokeWidth="0.8"
                strokeDasharray="4 7"
              />
            </motion.svg>
            {/* counter-rotating ring */}
            <motion.svg
              viewBox="0 0 100 100"
              className="absolute inset-[-10px] h-[calc(100%+20px)] w-[calc(100%+20px)]"
              animate={{ rotate: -360 }}
              transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
            >
              <circle
                cx="50"
                cy="50"
                r="48"
                fill="none"
                stroke="rgba(56,189,248,0.25)"
                strokeWidth="0.6"
              />
            </motion.svg>
            {/* progress arc */}
            <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full -rotate-90">
              <circle
                cx="50"
                cy="50"
                r="43"
                fill="none"
                stroke="rgba(255,255,255,0.08)"
                strokeWidth="2"
              />
              <motion.circle
                cx="50"
                cy="50"
                r="43"
                fill="none"
                stroke="url(#loader-grad)"
                strokeWidth="2"
                strokeLinecap="round"
                strokeDasharray={270.2}
                animate={{ strokeDashoffset: 270.2 - (270.2 * progress) / 100 }}
                transition={{ duration: 0.1, ease: "linear" }}
              />
              <defs>
                <linearGradient id="loader-grad" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#a78bfa" />
                  <stop offset="100%" stopColor="#38bdf8" />
                </linearGradient>
              </defs>
            </svg>

            {/* SK letters */}
            <div className="flex overflow-hidden">
              {["S", "K"].map((ch, i) => (
                <motion.span
                  key={ch}
                  initial={{ y: "110%", rotate: 10, opacity: 0 }}
                  animate={{ y: 0, rotate: 0, opacity: 1 }}
                  transition={{ delay: 0.15 + i * 0.12, duration: 0.8, ease: EASE }}
                  className="font-display text-4xl font-bold text-white md:text-5xl"
                >
                  {ch}
                </motion.span>
              ))}
            </div>
          </div>

          {/* name reveal */}
          <div className="mt-9 overflow-hidden">
            <motion.h1
              initial={{ y: "110%" }}
              animate={{ y: 0 }}
              transition={{ delay: 0.55, duration: 0.9, ease: EASE }}
              className="whitespace-nowrap font-display text-lg font-bold tracking-[0.4em] text-slate-200 md:text-2xl"
              aria-label="Sabreena Khan"
            >
              {NAME.split("").map((ch, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: ch === " " ? 0.4 : 1, y: 0 }}
                  transition={{ delay: 0.6 + i * 0.035, duration: 0.5 }}
                  className={ch === " " ? "inline-block w-3" : "inline-block"}
                >
                  {ch}
                </motion.span>
              ))}
            </motion.h1>
          </div>

          {/* progress bar */}
          <div className="mt-8 w-56 md:w-72">
            <div className="h-[3px] w-full overflow-hidden rounded-full bg-white/10">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-primary-light via-accent-light to-secondary-light"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.3em] text-slate-500">
              <span>Loading experience</span>
              <span className="text-primary-light">{progress}%</span>
            </div>
          </div>

          <button
            onClick={() => {
              setTimeout(() => setDone(true), 950);
            }}
            className="absolute bottom-10 font-mono text-[10px] uppercase tracking-[0.35em] text-slate-600 transition-colors hover:text-slate-300"
          >
            Skip intro
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
