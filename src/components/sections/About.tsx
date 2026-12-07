import { Code2, Cpu, Globe, Database, Compass, Layers } from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import { site } from "@/data/site";

const highlights = [
  {
    title: "Professional Internship",
    desc: "Completed a one-month internship at ZETSOL Technologies in a real development environment.",
    icon: Cpu,
    tint: "text-primary-light bg-primary/10",
  },
  {
    title: "UI/UX Mindset",
    desc: "Designing beautiful, responsive, and tactile interfaces that put users first.",
    icon: Globe,
    tint: "text-secondary-light bg-secondary/10",
  },
  {
    title: "Database Architecture",
    desc: "Structuring schemas and queries with MongoDB for real-world applications.",
    icon: Database,
    tint: "text-emerald-400 bg-emerald-500/10",
  },
  {
    title: "Clean Modular Code",
    desc: "Writing documented, reusable components across the MERN stack.",
    icon: Code2,
    tint: "text-accent-light bg-accent/10",
  },
];

const principles = [
  {
    icon: Compass,
    title: "Design with purpose",
    desc: "Every interface decision starts with the user's goal, not decoration.",
  },
  {
    icon: Layers,
    title: "Develop with passion",
    desc: "From database schema to pixel — I care about the whole stack.",
  },
];

export default function About() {
  return (
    <section id="about" className="relative px-5 sm:px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <p className="section-eyebrow mb-4">About</p>
          <h2 className="max-w-3xl font-display text-4xl font-bold leading-tight tracking-tight text-white md:text-6xl">
            Design with purpose.{" "}
            <span className="bg-gradient-to-r from-primary-light to-secondary-light bg-clip-text text-transparent">
              Develop with passion.
            </span>
          </h2>
        </Reveal>

        <div className="mt-16 max-w-5xl">
          {/* Bio + cards */}
          <div>
            <Reveal delay={0.15}>
              <div className="space-y-5 text-base leading-relaxed text-slate-400 md:text-lg">
                <p>
                  I am an intermediate student, MERN Stack Developer, and UI/UX
                  Designer passionate about building modern, responsive, and
                  user-friendly web applications. I enjoy learning new
                  technologies and creating solutions that deliver great user
                  experiences.
                </p>
                <p>
                  I completed a one-month internship at{" "}
                  <span className="text-slate-200">ZETSOL Technologies</span>,
                  where I gained hands-on experience in a professional
                  development environment and improved my technical,
                  problem-solving, and teamwork skills.
                </p>
                <p>
                  I have experience with HTML, CSS, JavaScript, React.js,
                  Tailwind CSS, Node.js, Express.js, and MongoDB — and I am
                  continuously enhancing my skills to grow as a Full Stack MERN
                  Developer.
                </p>
              </div>
            </Reveal>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {highlights.map((h, i) => {
                const Icon = h.icon;
                return (
                  <Reveal key={h.title} delay={0.1 + i * 0.08}>
                    <div className="glass group h-full rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1 hover:border-primary-light/30 hover:bg-white/[0.05] hover:shadow-[0_20px_60px_-28px_rgba(124,58,237,0.4)]">
                      <div className={`mb-4 inline-flex rounded-xl p-2.5 ${h.tint}`}>
                        <Icon size={19} />
                      </div>
                      <h3 className="font-display text-sm font-semibold text-white">
                        {h.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                        {h.desc}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {principles.map((p, i) => {
                const Icon = p.icon;
                return (
                  <Reveal key={p.title} delay={0.3 + i * 0.08}>
                    <div className="flex items-start gap-4 rounded-2xl border border-dashed border-white/10 p-5">
                      <Icon size={20} className="mt-0.5 shrink-0 text-primary-light" />
                      <div>
                        <h4 className="font-display text-sm font-semibold text-slate-200">
                          {p.title}
                        </h4>
                        <p className="mt-1 text-sm text-slate-500">{p.desc}</p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <Reveal delay={0.35} className="mt-8">
              <a
                href={site.resume}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary-light transition-colors hover:text-white"
              >
                Download résumé →
              </a>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
