"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  AnimatePresence,
} from "framer-motion";
import { ArrowDown, ArrowUpRight, Github, Linkedin, Sparkles } from "lucide-react";
import Magnetic from "@/components/animations/MagneticButton";
import { site } from "@/data/site";

const HeroScene = dynamic(() => import("@/components/three/HeroScene"), {
  ssr: false,
});

const roles = ["MERN STACK DEVELOPER", "UI/UX DESIGNER", "DIGITAL EXPERIENCE CREATOR"];
const ticker = [
  "React.js", "Next.js", "Node.js", "Express.js", "MongoDB", "TypeScript",
  "Tailwind CSS", "UI/UX Design", "HTML5", "CSS3", "JavaScript",
];

const ease = [0.16, 1, 0.3, 1] as const;

function Word({ word, startDelay }: { word: string; startDelay: number }) {
  return (
    <span className="inline-flex overflow-hidden pb-[0.08em] -mb-[0.08em]">
      {word.split("").map((char, i) => (
        <motion.span
          key={i}
          initial={{ y: "110%", rotate: 8 }}
          animate={{ y: 0, rotate: 0 }}
          transition={{ delay: startDelay + i * 0.05, duration: 1, ease }}
          className="inline-block will-change-transform"
        >
          {char === " " ? "\u00A0" : char}
        </motion.span>
      ))}
    </span>
  );
}

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], [0, 220]);
  const yCopy = useTransform(scrollYProgress, [0, 0.6], [0, 120]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  useEffect(() => {
    const id = setInterval(() => setRoleIndex((i) => (i + 1) % roles.length), 3000);
    return () => clearInterval(id);
  }, []);

  const onMove = (e: React.MouseEvent<HTMLElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    setMouse({
      x: ((e.clientX - r.left) / r.width - 0.5) * 2,
      y: ((e.clientY - r.top) / r.height - 0.5) * 2,
    });
  };

  const floatingTech = ["React.js", "Next.js", "Node.js", "MongoDB", "TypeScript", "Tailwind CSS"];
  const chipPos = [
    { left: "6%", top: "4%", dur: 5 },
    { left: "44%", top: "14%", dur: 6 },
    { left: "62%", top: "44%", dur: 5.5 },
    { left: "10%", top: "64%", dur: 6.5 },
    { left: "50%", top: "80%", dur: 5.2 },
    { left: "20%", top: "34%", dur: 7 },
  ];

  return (
    <section
      id="home"
      onMouseMove={onMove}
      className="relative flex min-h-svh flex-col overflow-hidden px-5 sm:px-6 pb-28 pt-32 md:px-12 lg:px-20"
    >
      {/* Mouse spotlight */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background: `radial-gradient(600px circle at ${50 + mouse.x * 30}% ${45 + mouse.y * 25}%, rgba(124,58,237,0.15), transparent 65%)`,
        }}
      />
      {/* Gradient orbs */}
      <motion.div style={{ y: yBg }} className="pointer-events-none absolute inset-0">
        <div className="absolute -left-40 top-[-15%] h-[34rem] w-[34rem] rounded-full bg-primary/15 blur-[130px]" />
        <div className="absolute -right-32 bottom-[-20%] h-[30rem] w-[30rem] rounded-full bg-secondary/12 blur-[130px]" />
        <div className="absolute left-1/2 top-1/3 h-72 w-72 -translate-x-1/2 rounded-full bg-accent/10 blur-[110px]" />
      </motion.div>

      {/* Orbit rings decoration */}
      <motion.div
        aria-hidden
        style={{ opacity }}
        className="pointer-events-none absolute right-[-8rem] top-[8%] hidden h-[30rem] w-[30rem] lg:block"
      >
        <div className="absolute inset-0 rounded-full border border-white/[0.05]" />
        <div className="absolute inset-10 rounded-full border border-dashed border-primary-light/15" style={{ animation: "spin 40s linear infinite" }} />
        <div className="absolute inset-24 rounded-full border border-white/[0.04]" />
        <motion.span
          className="absolute left-1/2 top-0 ml-[-4px] mt-[-4px] h-2 w-2 rounded-full bg-primary-light shadow-[0_0_16px_#a78bfa]"
          animate={reduce ? {} : { rotate: 360 }}
          transition={{ duration: 12, repeat: Infinity, ease: "linear" }}
          style={{ transformOrigin: "4px 240px" }}
        />
      </motion.div>

      {/* 3D scene */}
      <motion.div style={{ opacity }} className="pointer-events-none absolute inset-0 opacity-70">
        <HeroScene />
      </motion.div>

      {/* Grid overlay */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(148,163,255,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(148,163,255,0.07) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 80% 70% at 50% 40%, black 30%, transparent 75%)",
        }}
      />

      <motion.div style={{ opacity, y: yCopy }} className="relative z-10 mx-auto w-full max-w-7xl flex-1">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Copy */}
          <div className="lg:col-span-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15, duration: 0.8, ease }}
              className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-primary-light/25 bg-primary/10 px-4 py-1.5"
            >
              <Sparkles size={12} className="text-primary-light" />
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.3em] text-primary-light">
                Portfolio — 2027
              </span>
              <span className="relative flex h-1.5 w-1.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-400" />
              </span>
            </motion.div>

            <h1 className="font-display text-[13.5vw] font-bold leading-[0.95] tracking-tight text-white sm:text-7xl md:text-8xl xl:text-[7.5rem]">
              <Word word="SABREENA" startDelay={0.25} />
              <br />
              <span className="animate-gradient-text bg-gradient-to-r from-primary-light via-white to-secondary-light bg-clip-text text-transparent">
                <Word word="KHAN." startDelay={0.55} />
              </span>
            </h1>

            {/* rotating role */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.05, duration: 0.8, ease }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <span className="relative flex h-7 items-center overflow-hidden font-mono text-sm tracking-[0.25em] text-slate-300 md:text-base">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roles[roleIndex]}
                    initial={{ y: 28, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -28, opacity: 0 }}
                    transition={{ duration: 0.45, ease }}
                    className="whitespace-nowrap bg-gradient-to-r from-primary-light to-secondary-light bg-clip-text text-transparent"
                  >
                    {roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
                <span className="ml-2 inline-block h-4 w-[2px] animate-pulse bg-secondary-light align-middle" />
              </span>
              <span className="hidden h-4 w-px bg-white/15 md:block" />
              <span className="hidden text-sm text-slate-400 md:block">
                {site.tagline}
              </span>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.8, ease }}
              className="mt-6 max-w-xl text-base leading-relaxed text-slate-400"
            >
              {site.intro}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.35, duration: 0.8, ease }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <Magnetic>
                <a
                  href="#projects"
                  className="group relative inline-flex w-full items-center justify-center gap-2 overflow-hidden rounded-full bg-gradient-to-r from-primary to-accent px-8 py-4 font-display text-sm font-semibold text-white shadow-lg shadow-primary/30 transition-shadow hover:shadow-primary/50 sm:w-auto"
                >
                  <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                  Explore My Work
                  <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="#contact"
                  className="glass inline-flex w-full items-center justify-center gap-2 rounded-full px-8 py-4 font-display text-sm font-semibold text-slate-200 transition-colors hover:border-primary-light/40 hover:text-white sm:w-auto"
                >
                  Let&apos;s Connect
                </a>
              </Magnetic>
              <div className="flex w-full items-center justify-center gap-3 sm:w-auto sm:justify-start sm:pl-2">
                <a
                  href={site.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="rounded-full border border-white/10 p-3 text-slate-400 transition-all hover:border-primary-light/50 hover:text-white"
                >
                  <Github size={17} />
                </a>
                <a
                  href={site.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  className="rounded-full border border-white/10 p-3 text-slate-400 transition-all hover:border-secondary-light/50 hover:text-white"
                >
                  <Linkedin size={17} />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Floating tech chips */}
          <div className="relative hidden h-[420px] lg:col-span-4 lg:block">
            {floatingTech.map((tech, i) => (
              <motion.span
                key={tech}
                initial={{ opacity: 0, scale: 0.6, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 1.6 + i * 0.12, duration: 0.7, ease }}
                className="glass absolute rounded-full px-4 py-2 font-mono text-[11px] tracking-wider text-slate-300"
                style={{
                  left: chipPos[i].left,
                  top: chipPos[i].top,
                  animation: reduce
                    ? undefined
                    : `float-medium ${chipPos[i].dur}s ease-in-out ${i * 0.6}s infinite`,
                }}
              >
                {tech}
              </motion.span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Bottom: scroll cue + ticker */}
      <div className="relative z-10 mt-16 flex flex-col items-center gap-5">
        <motion.a
          href="#about"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.1, duration: 1 }}
          className="flex flex-col items-center gap-2 text-slate-500 transition-colors hover:text-primary-light"
          aria-label="Scroll down"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.35em]">Scroll</span>
          <motion.span
            animate={reduce ? {} : { y: [0, 8, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown size={16} />
          </motion.span>
        </motion.a>

        <div className="w-full overflow-hidden border-y border-white/[0.06] py-3 [mask-image:linear-gradient(90deg,transparent,black_12%,black_88%,transparent)]">
          <div className="flex w-max animate-marquee gap-8">
            {[...ticker, ...ticker].map((t, i) => (
              <span
                key={`${t}-${i}`}
                className="flex items-center gap-8 whitespace-nowrap font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-slate-600"
              >
                {t}
                <span className="h-1 w-1 rounded-full bg-primary/60" />
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
