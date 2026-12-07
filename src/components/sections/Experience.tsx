import { Briefcase, MapPin } from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import { experience } from "@/data/experience";

export default function Experience() {
  return (
    <section id="experience" className="relative overflow-x-clip px-5 sm:px-6 py-24 md:px-12 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-40 bottom-0 h-96 w-96 rounded-full bg-primary/10 blur-[130px]"
      />
      <div className="relative mx-auto max-w-5xl">
        <Reveal>
          <p className="section-eyebrow mb-4">Journey</p>
          <h2 className="max-w-2xl font-display text-4xl font-bold tracking-tight text-white md:text-6xl">
            Professional{" "}
            <span className="bg-gradient-to-r from-primary-light to-secondary-light bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
        </Reveal>

        <div className="relative mt-16">
          {/* connecting line */}
          <div
            aria-hidden
            className="absolute bottom-8 left-[19px] top-8 w-px bg-gradient-to-b from-primary-light/60 via-secondary-light/40 to-transparent md:left-1/2"
          />

          <div className="space-y-12">
            {experience.map((exp, i) => (
              <Reveal key={exp.id} delay={i * 0.12}>
                <div
                  className={`relative flex gap-6 md:w-1/2 ${
                    i % 2 === 0
                      ? "md:pr-14 md:text-right"
                      : "md:ml-auto md:pl-14"
                  }`}
                >
                  {/* node */}
                  <span
                    className={`absolute top-2 flex h-10 w-10 items-center justify-center rounded-full border border-primary-light/40 bg-graphite-2 text-primary-light shadow-[0_0_24px_rgba(167,139,250,0.35)] ${
                      i % 2 === 0
                        ? "left-0 md:-right-5 md:left-auto"
                        : "left-0 md:-left-5"
                    }`}
                  >
                    <Briefcase size={16} />
                  </span>

                  <div className="glass ml-16 rounded-2xl p-6 transition-all duration-300 hover:border-primary-light/30 hover:shadow-[0_20px_60px_-28px_rgba(124,58,237,0.4)] md:ml-0">
                    <div
                      className={`flex flex-wrap items-center gap-3 ${
                        i % 2 === 0 ? "md:justify-end" : ""
                      }`}
                    >
                      <span className="rounded-full bg-primary/15 px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-primary-light">
                        {exp.duration}
                      </span>
                      <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-slate-500">
                        <MapPin size={11} /> {exp.period}
                      </span>
                    </div>
                    <h3 className="mt-3 font-display text-xl font-bold text-white md:text-2xl">
                      {exp.company}
                    </h3>
                    <p className="mt-0.5 font-mono text-xs uppercase tracking-[0.2em] text-secondary-light">
                      {exp.role}
                    </p>
                    <ul className="mt-4 space-y-2">
                      {exp.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-400"
                        >
                          <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary-light" />
                          {h}
                        </li>
                      ))}
                    </ul>
                    <div
                      className={`mt-5 flex flex-wrap gap-2 ${
                        i % 2 === 0 ? "md:justify-end" : ""
                      }`}
                    >
                      {exp.skills.map((s) => (
                        <span
                          key={s}
                          className="rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-400"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
