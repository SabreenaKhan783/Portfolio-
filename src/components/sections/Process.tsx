import { Search, Map, PenTool, Code2, Bug, Rocket } from "lucide-react";
import Reveal from "@/components/animations/Reveal";

const steps = [
  {
    n: "01",
    title: "Discover",
    desc: "Understand requirements, users, and the problem worth solving.",
    icon: Search,
  },
  {
    n: "02",
    title: "Plan",
    desc: "Define objectives, architecture, data models, and milestones.",
    icon: Map,
  },
  {
    n: "03",
    title: "Design",
    desc: "Craft user-focused interfaces with intent and polish.",
    icon: PenTool,
  },
  {
    n: "04",
    title: "Develop",
    desc: "Build responsive, scalable applications across the stack.",
    icon: Code2,
  },
  {
    n: "05",
    title: "Test",
    desc: "Validate functionality, responsiveness, and edge cases.",
    icon: Bug,
  },
  {
    n: "06",
    title: "Deploy",
    desc: "Publish the completed application to the world.",
    icon: Rocket,
  },
];

export default function Process() {
  return (
    <section id="process" className="relative overflow-x-clip px-5 sm:px-6 py-24 md:px-12 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-32 top-1/3 h-96 w-96 rounded-full bg-accent/10 blur-[130px]"
      />
      <div className="relative mx-auto max-w-7xl">
        <Reveal>
          <p className="section-eyebrow mb-4">Workflow</p>
          <h2 className="max-w-2xl font-display text-4xl font-bold tracking-tight text-white md:text-6xl">
            How I{" "}
            <span className="bg-gradient-to-r from-primary-light to-secondary-light bg-clip-text text-transparent">
              build
            </span>
          </h2>
          <p className="mt-5 max-w-lg text-sm leading-relaxed text-slate-400">
            A disciplined six-stage process that keeps every project
            user-centered, technically sound, and shipped on time.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {steps.map((step, i) => {
            const Icon = step.icon;
            return (
              <Reveal key={step.n} delay={i * 0.07}>
                <div className="glass group relative h-full overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary-light/30 hover:shadow-[0_24px_70px_-28px_rgba(124,58,237,0.45)]">
                  <div
                    aria-hidden
                    className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-primary/10 blur-2xl opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                  />
                  <div className="relative flex items-start justify-between">
                    <span className="font-display text-4xl font-bold text-white/[0.08] transition-colors duration-300 group-hover:text-primary-light/25">
                      {step.n}
                    </span>
                    <span className="rounded-xl border border-white/[0.08] bg-white/[0.03] p-2.5 text-slate-300 transition-colors group-hover:border-primary-light/40 group-hover:text-primary-light">
                      <Icon size={19} />
                    </span>
                  </div>
                  <h3 className="relative mt-6 font-display text-lg font-semibold text-white">
                    {step.title}
                  </h3>
                  <p className="relative mt-2 text-sm leading-relaxed text-slate-400">
                    {step.desc}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
