import { Github, Star, GitFork, ArrowUpRight } from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import { site } from "@/data/site";

interface Repo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  stargazers_count: number;
  forks_count: number;
  language: string | null;
  updated_at: string;
}

async function getRepos(): Promise<Repo[]> {
  try {
    const res = await fetch(
      "https://api.github.com/users/SabreenaKhan783/repos?per_page=6&sort=updated&type=owner",
      { next: { revalidate: 3600 } }
    );
    if (!res.ok) return [];
    return res.json();
  } catch {
    return [];
  }
}

export default async function GitHubSection() {
  const repos = await getRepos();

  return (
    <section id="github" className="relative px-5 sm:px-6 py-24 md:px-12 md:py-32">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <p className="section-eyebrow mb-4">Open Source</p>
              <h2 className="max-w-2xl font-display text-4xl font-bold tracking-tight text-white md:text-6xl">
                On{" "}
                <span className="bg-gradient-to-r from-primary-light to-secondary-light bg-clip-text text-transparent">
                  GitHub
                </span>
              </h2>
            </div>
            <a
              href={site.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 px-5 sm:px-6 py-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] text-slate-200 transition-colors hover:border-primary-light/50 hover:text-primary-light"
            >
              <Github size={15} />
              SabreenaKhan783
              <ArrowUpRight
                size={14}
                className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </div>
        </Reveal>

        {repos.length > 0 ? (
          <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {repos.map((repo, i) => (
              <Reveal key={repo.id} delay={i * 0.06}>
                <a
                  href={repo.html_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass group flex h-full flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary-light/30 hover:shadow-[0_24px_70px_-28px_rgba(124,58,237,0.45)]"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Github size={18} className="shrink-0 text-slate-500 transition-colors group-hover:text-primary-light" />
                      <h3 className="truncate font-display text-base font-semibold text-white">
                        {repo.name}
                      </h3>
                    </div>
                    {repo.language && (
                      <span className="shrink-0 rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                        {repo.language}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">
                    {repo.description || "Public repository."}
                  </p>
                  <div className="mt-5 flex items-center gap-5 border-t border-white/[0.06] pt-4 font-mono text-[11px] text-slate-500">
                    <span className="flex items-center gap-1.5">
                      <Star size={12} /> {repo.stargazers_count}
                    </span>
                    <span className="flex items-center gap-1.5">
                      <GitFork size={12} /> {repo.forks_count}
                    </span>
                    <span className="ml-auto">
                      {new Date(repo.updated_at).toLocaleDateString("en-US", {
                        month: "short",
                        year: "numeric",
                      })}
                    </span>
                  </div>
                </a>
              </Reveal>
            ))}
          </div>
        ) : (
          <Reveal delay={0.1} className="mt-14">
            <div className="glass rounded-2xl p-10 text-center">
              <Github size={32} className="mx-auto text-slate-600" />
              <p className="mt-4 text-slate-400">
                Repository data is temporarily unavailable.
              </p>
              <a
                href={site.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-block font-mono text-xs font-semibold uppercase tracking-[0.2em] text-primary-light hover:text-white"
              >
                Visit GitHub profile →
              </a>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
