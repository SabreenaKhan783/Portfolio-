"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowUpRight,
  ExternalLink,
  Github,
  X,
  Layers,
  Sparkles,
} from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import { projects, type Project } from "@/data/projects";

function ProjectModal({
  project,
  onClose,
}: {
  project: Project;
  onClose: () => void;
}) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[180] flex items-end justify-center bg-ink/85 backdrop-blur-md md:items-center md:p-8"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} case study`}
    >
      <motion.div
        initial={{ opacity: 0, y: 48, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 32, scale: 0.97 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        onClick={(e) => e.stopPropagation()}
        className="glass-strong relative max-h-[92dvh] w-full max-w-4xl overflow-y-auto rounded-t-3xl md:rounded-3xl"
      >
        <button
          onClick={onClose}
          aria-label="Close case study"
          className="absolute right-5 top-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-ink/60 text-slate-300 backdrop-blur transition-colors hover:border-primary-light/50 hover:text-white"
        >
          <X size={18} />
        </button>

        {/* Cover */}
        <div className="relative aspect-[16/9] overflow-hidden">
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} preview`}
              fill
              sizes="(max-width: 896px) 100vw, 896px"
              className="object-cover"
            />
          ) : (
            <div
              className={`absolute inset-0 bg-gradient-to-br ${project.accent ?? "from-primary/40 to-secondary/20"}`}
            >
              <div
                aria-hidden
                className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/[0.06] blur-2xl"
              />
              <div
                aria-hidden
                className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-primary/20 blur-3xl"
              />
              <span className="absolute bottom-4 left-6 font-display text-7xl font-bold text-white/[0.07] md:text-8xl">
                {String(project.id).padStart(2, "0")}
              </span>
              <span className="absolute right-6 top-5 font-mono text-[10px] font-bold uppercase tracking-[0.3em] text-white/40">
                {project.category}
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-graphite-2 via-graphite-2/40 to-transparent" />
          <div className="absolute bottom-5 left-6 right-6">
            <p className="font-mono text-[11px] uppercase tracking-[0.25em] text-primary-light">
              {project.subtitle} — {project.category}
            </p>
            <h3 className="mt-1 font-display text-3xl font-bold text-white md:text-4xl">
              {project.title}
            </h3>
          </div>
        </div>

        {/* Mobile drag handle */}
        <div
          aria-hidden
          className="sticky top-0 z-10 flex justify-center bg-graphite-2/80 pt-3 backdrop-blur md:hidden"
        >
          <span className="h-1.5 w-12 rounded-full bg-white/15" />
        </div>

        <div className="space-y-8 p-5 sm:p-6 md:p-9">
          <div>
            <h4 className="section-eyebrow mb-3">Overview</h4>
            <p className="leading-relaxed text-slate-300">{project.overview}</p>
          </div>

          <div>
            <h4 className="section-eyebrow mb-4">Features</h4>
            <ul className="grid gap-3 sm:grid-cols-2">
              {project.features.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-3 rounded-xl border border-white/[0.06] bg-white/[0.02] p-3.5 text-sm text-slate-300"
                >
                  <Sparkles size={15} className="mt-0.5 shrink-0 text-primary-light" />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="section-eyebrow mb-3">Technology Stack</h4>
            <div className="flex flex-wrap gap-2">
              {project.stack.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-secondary-light/25 bg-secondary/10 px-3.5 py-1.5 font-mono text-xs font-semibold text-secondary-light"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          {/* Live demos */}
          {(project.demoLink || (project.demos && project.demos.length > 0)) && (
            <div>
              <h4 className="section-eyebrow mb-3">Live Demos</h4>
              <div className="grid gap-3 sm:grid-cols-2">
                {(project.demos ?? [{ label: "Live Demo", url: project.demoLink! }]).map(
                  (d) => (
                    <a
                      key={d.url}
                      href={d.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link glass flex items-center justify-between gap-3 rounded-2xl px-5 py-4 transition-all duration-300 hover:border-primary-light/50 hover:bg-primary/5"
                    >
                      <span className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-primary/25 to-accent/20 text-primary-light">
                          <ExternalLink size={15} />
                        </span>
                        <span>
                          <span className="block font-mono text-[9px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                            Open in new tab
                          </span>
                          <span className="block font-display text-sm font-semibold text-slate-200 transition-colors group-hover/link:text-white">
                            {d.label}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRight
                        size={15}
                        className="shrink-0 text-slate-600 transition-all group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-primary-light"
                      />
                    </a>
                  )
                )}
              </div>
            </div>
          )}

          {/* Source code */}
          {(project.codeLink || (project.repositories && project.repositories.length > 0)) && (
            <div>
              <h4 className="section-eyebrow mb-3">Repositories</h4>
              <div className="grid gap-3 sm:grid-cols-2">
                {(project.repositories ?? [{ label: "Source Code", url: project.codeLink! }]).map(
                  (r) => (
                    <a
                      key={r.url}
                      href={r.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link glass flex items-center justify-between gap-3 rounded-2xl px-5 py-4 transition-all duration-300 hover:border-secondary-light/50 hover:bg-secondary/5"
                    >
                      <span className="flex items-center gap-3">
                        <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-secondary/10 text-secondary-light">
                          <Github size={15} />
                        </span>
                        <span className="font-display text-sm font-semibold text-slate-200 transition-colors group-hover/link:text-white">
                          {r.label}
                        </span>
                      </span>
                      <ArrowUpRight
                        size={15}
                        className="shrink-0 text-slate-600 transition-all group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5 group-hover/link:text-secondary-light"
                      />
                    </a>
                  )
                )}
              </div>
            </div>
          )}

          {project.extraLinks && project.extraLinks.length > 0 && (
            <div>
              <h4 className="section-eyebrow mb-3">Related Links</h4>
              <div className="flex flex-wrap gap-2">
                {project.extraLinks.map((l) => (
                  <a
                    key={l.url}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-xs text-slate-300 transition-colors hover:border-secondary-light/40 hover:text-secondary-light"
                  >
                    {l.label} <ArrowUpRight size={12} />
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}

function TiltCard({
  project,
  index,
  onOpen,
}: {
  project: Project;
  index: number;
  onOpen: (p: Project) => void;
}) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, px: 0, py: 0 });
  const [hov, setHov] = useState(false);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width - 0.5;
    const py = (e.clientY - r.top) / r.height - 0.5;
    setTilt({ rx: -py * 7, ry: px * 9, px, py });
  };

  const reset = () => setTilt({ rx: 0, ry: 0, px: 0, py: 0 });
  const mag = Math.min(1, Math.hypot(tilt.px, tilt.py) * 2);

  return (
    <motion.article
      initial={{ opacity: 0, y: 48 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="group"
    >
      <div
        data-cursor="view"
        onClick={() => onOpen(project)}
        onMouseMove={onMove}
        onMouseEnter={() => setHov(true)}
        onMouseLeave={() => {
          setHov(false);
          reset();
        }}
        style={{
          transform: `perspective(1100px) translateY(${hov ? -6 : 0}px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
          transition: "transform 0.2s ease-out",
        }}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => e.key === "Enter" && onOpen(project)}
        aria-label={`Open case study: ${project.title}`}
        className="glass group relative cursor-pointer overflow-hidden rounded-3xl transition-shadow duration-500 hover:shadow-[0_30px_90px_-24px_rgba(124,58,237,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-light/60"
      >
        {project.featured && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-8 top-0 z-10 h-px bg-gradient-to-r from-transparent via-primary-light/70 to-transparent"
          />
        )}
        {/* Mouse spotlight */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-[5] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(460px circle at ${50 + tilt.px * 45}% ${45 + tilt.py * 45}%, rgba(167,139,250,0.14), transparent 60%)`,
          }}
        />

        {/* Cursor-tracked gradient border */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 z-20 rounded-3xl p-px opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background: `radial-gradient(280px circle at ${50 + tilt.px * 55}% ${50 + tilt.py * 55}%, rgba(167,139,250,0.9), rgba(56,189,248,0.45) 45%, transparent 75%)`,
            WebkitMask:
              "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
            WebkitMaskComposite: "xor",
            maskComposite: "exclude",
          }}
        />

        {/* Cover */}
        <div className="relative aspect-[16/9] overflow-hidden">
          {project.image ? (
            <Image
              src={project.image}
              alt={`${project.title} — ${project.subtitle}`}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
              style={{
                transform: `translate(${tilt.px * -16 * mag}px, ${tilt.py * -12 * mag}px) scale(${1 + 0.07 * mag})`,
                transition: "transform 0.45s cubic-bezier(0.16,1,0.3,1)",
              }}
            />
          ) : (
            <div
              className={`absolute inset-0 bg-gradient-to-br ${project.accent ?? "from-primary/40 to-secondary/20"}`}
            >
              <div
                aria-hidden
                className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/[0.06] blur-2xl"
              />
              <div
                aria-hidden
                className="absolute -bottom-20 -left-10 h-56 w-56 rounded-full bg-primary/20 blur-3xl"
              />
              <span className="absolute bottom-4 left-6 font-display text-7xl font-bold text-white/[0.07] md:text-8xl">
                {String(project.id).padStart(2, "0")}
              </span>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-graphite-2 via-graphite-2/30 to-transparent" />

          <div className="absolute left-4 top-4 flex max-w-[calc(100%-2rem)] flex-wrap items-center gap-2 sm:left-5 sm:top-5">
            <span className="rounded-full border border-white/15 bg-ink/60 px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-slate-200 backdrop-blur">
              {String(project.id).padStart(2, "0")} — {project.category}
            </span>
            {project.featured && (
              <span className="rounded-full bg-gradient-to-r from-primary to-accent px-3 py-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.2em] text-white">
                Featured
              </span>
            )}
          </div>

          <div className="absolute bottom-5 right-5 flex h-12 w-12 translate-y-3 items-center justify-center rounded-full bg-white/10 opacity-0 backdrop-blur transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
            <ArrowUpRight size={18} className="text-white" />
          </div>
        </div>

        {/* Content */}
        <div className="p-5 sm:p-6 md:p-7">
          <div className="flex flex-wrap gap-2">
            {project.stack.slice(0, 4).map((t) => (
              <span
                key={t}
                className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-400"
              >
                {t}
              </span>
            ))}
            {project.stack.length > 4 && (
              <span className="rounded-full border border-white/[0.08] px-3 py-1 font-mono text-[10px] text-slate-500">
                +{project.stack.length - 4}
              </span>
            )}
          </div>

          <h3 className="mt-4 font-display text-2xl font-bold text-white transition-colors group-hover:text-primary-light md:text-3xl">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-slate-400">
            {project.description}
          </p>

          <div className="mt-5 flex items-center justify-between border-t border-white/[0.06] pt-5">
            <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500">
              Case study
            </span>
            <span className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-300 transition-colors group-hover:text-primary-light">
              View project <ArrowUpRight size={14} />
            </span>
          </div>
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [open, setOpen] = useState<Project | null>(null);

  return (
    <section id="projects" className="relative px-5 sm:px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="section-eyebrow mb-4">Selected Work</p>
              <h2 className="max-w-2xl font-display text-4xl font-bold tracking-tight text-white md:text-6xl">
                Projects that{" "}
                <span className="bg-gradient-to-r from-primary-light to-secondary-light bg-clip-text text-transparent">
                  ship &amp; shine
                </span>
              </h2>
            </div>
            <div className="flex items-end gap-6">
              <p className="max-w-sm text-sm leading-relaxed text-slate-400">
                Real applications built with the MERN stack — each one a complete
                case study, from interface to database.
              </p>
              <span className="hidden shrink-0 font-display text-6xl font-bold leading-none text-white/[0.07] md:block">
                {String(projects.length).padStart(2, "0")}
              </span>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          {projects.map((p, i) => (
            <TiltCard key={p.id} project={p} index={i} onOpen={setOpen} />
          ))}

          {/* GitHub CTA tile */}
          <Reveal delay={0.2} className="lg:col-span-2">
            <a
              href="https://github.com/SabreenaKhan783"
              target="_blank"
              rel="noopener noreferrer"
              className="glass group flex flex-col items-start justify-between gap-6 rounded-3xl p-8 transition-all duration-300 hover:border-primary-light/30 hover:shadow-[0_24px_80px_-28px_rgba(124,58,237,0.5)] md:flex-row md:items-center"
            >
              <div className="flex items-center gap-5">
                <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-graphite-2 to-ink text-slate-300 transition-colors group-hover:text-white">
                  <Layers size={24} />
                </span>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    More on GitHub
                  </h3>
                  <p className="mt-1 text-sm text-slate-400">
                    Explore the full repository archive — experiments,
                    coursework, and side projects.
                  </p>
                </div>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 sm:px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-slate-200 transition-colors group-hover:border-primary-light/50 group-hover:text-primary-light">
                <Github size={15} /> View repositories
              </span>
            </a>
          </Reveal>
        </div>
      </div>

      <AnimatePresence>
        {open && <ProjectModal project={open} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </section>
  );
}
