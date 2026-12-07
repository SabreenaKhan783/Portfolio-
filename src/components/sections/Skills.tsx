"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Code2, Server, Database, Palette, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import { skillCategories, marqueeSkills } from "@/data/skills";

const categoryIcons: Record<string, typeof Code2> = {
  frontend: Code2,
  backend: Server,
  database: Database,
  design: Palette,
};

const categoryAccents: Record<string, string> = {
  frontend: "from-violet-500/20 to-transparent text-primary-light border-primary-light/20",
  backend: "from-emerald-500/15 to-transparent text-emerald-400 border-emerald-400/20",
  database: "from-cyan-500/15 to-transparent text-secondary-light border-secondary-light/20",
  design: "from-blue-500/15 to-transparent text-accent-light border-accent-light/20",
};

export default function Skills() {
  const [active, setActive] = useState<string | null>(null);

  return (
    <section id="skills" className="relative overflow-hidden px-5 sm:px-6 py-24 md:px-12 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-secondary/10 blur-[130px]"
      />
      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <p className="section-eyebrow mb-4">Capabilities</p>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <h2 className="max-w-xl font-display text-4xl font-bold tracking-tight text-white md:text-6xl">
              Skills{" "}
              <span className="bg-gradient-to-r from-primary-light to-secondary-light bg-clip-text text-transparent">
                Universe
              </span>
            </h2>
            <p className="max-w-sm text-sm leading-relaxed text-slate-400">
              A focused toolkit spanning the entire MERN stack — from semantic
              markup to database architecture and interface design.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {skillCategories.map((cat, i) => {
            const Icon = categoryIcons[cat.id];
            const isActive = active === cat.id;
            return (
              <Reveal key={cat.id} delay={i * 0.08}>
                <motion.div
                  onMouseEnter={() => setActive(cat.id)}
                  onMouseLeave={() => setActive(null)}
                  animate={{ y: isActive ? -6 : 0 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20 }}
                  className={`glass group relative h-full overflow-hidden rounded-2xl border p-6 transition-all duration-300 ${
                    isActive
                      ? "border-white/20 shadow-[0_24px_70px_-24px_rgba(124,58,237,0.5)]"
                      : "hover:border-white/15 hover:shadow-[0_20px_60px_-28px_rgba(124,58,237,0.4)]"
                  }`}
                >
                  <div
                    className={`pointer-events-none absolute inset-0 bg-gradient-to-b ${categoryAccents[cat.id].split(" ").slice(0, 2).join(" ")} opacity-0 transition-opacity duration-500 ${isActive ? "opacity-100" : ""}`}
                  />
                  <div className="relative">
                    <div className="mb-5 flex items-center justify-between">
                      <span
                        className={`rounded-xl border p-2.5 ${categoryAccents[cat.id]}`}
                      >
                        <Icon size={20} />
                      </span>
                      <ArrowUpRight
                        size={16}
                        className={`text-slate-600 transition-all duration-300 ${isActive ? "translate-x-0.5 -translate-y-0.5 text-white" : ""}`}
                      />
                    </div>
                    <h3 className="font-display text-lg font-semibold text-white">
                      {cat.label}
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">{cat.tagline}</p>
                    <ul className="mt-5 space-y-3">
                      {cat.skills.map((s) => (
                        <li
                          key={s.name}
                          className="group/item"
                          title={s.description}
                        >
                          <span className="block text-sm font-medium text-slate-300 transition-colors group-hover/item:text-white">
                            {s.name}
                          </span>
                          <span className="mt-0.5 block text-xs leading-relaxed text-slate-500">
                            {s.description}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </Reveal>
            );
          })}
        </div>
      </div>

      {/* Infinite marquee */}
      <div className="relative mt-20 overflow-hidden border-y border-white/[0.06] py-6">
        <div className="flex w-max animate-marquee gap-10">
          {[...marqueeSkills, ...marqueeSkills].map((skill, i) => (
            <span
              key={`${skill}-${i}`}
              className="flex items-center gap-10 whitespace-nowrap font-display text-lg font-semibold text-slate-600 transition-colors hover:text-slate-300"
            >
              {skill}
              <span className="h-1.5 w-1.5 rounded-full bg-primary/50" />
            </span>
          ))}
        </div>
        <div className="pointer-events-none absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-ink to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-ink to-transparent" />
      </div>
    </section>
  );
}
