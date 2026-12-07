"use client";

import { ArrowUp, Github, Linkedin, Mail } from "lucide-react";
import { site } from "@/data/site";

const nav = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Contact", href: "#contact" },
];

export default function Footer() {
  const socials = [
    { name: "GitHub", href: site.github, icon: Github },
    { name: "LinkedIn", href: site.linkedin, icon: Linkedin },
    { name: "Email", href: `mailto:${site.email}`, icon: Mail },
  ];

  return (
    <footer className="relative overflow-hidden border-t border-white/[0.06] bg-graphite">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 left-1/2 h-80 w-[42rem] -translate-x-1/2 rounded-full bg-primary/10 blur-[120px]"
      />
      <div className="relative mx-auto max-w-7xl px-5 sm:px-6 py-16 md:px-12">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-end">
          <div>
            <a href="#home" className="flex items-center gap-3">
              <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-primary to-accent font-display text-lg font-bold text-white shadow-lg shadow-primary/30">
                SK
              </span>
              <span>
                <span className="block font-display text-xl font-bold text-white">
                  SABREENA KHAN
                </span>
                <span className="block font-mono text-[11px] uppercase tracking-[0.25em] text-slate-500">
                  {site.title}
                </span>
              </span>
            </a>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-400">
              {site.tagline}
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-7 gap-y-3">
              {nav.map((l) => (
                <li key={l.name}>
                  <a
                    href={l.href}
                    className="font-mono text-xs uppercase tracking-[0.18em] text-slate-400 transition-colors hover:text-primary-light"
                  >
                    {l.name}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            {socials.map(({ name, href, icon: Icon }) => (
              <a
                key={name}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={name}
                className="rounded-full border border-white/10 p-3 text-slate-400 transition-all hover:border-primary-light/50 hover:text-white"
              >
                <Icon size={17} />
              </a>
            ))}
            <button
              onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
              aria-label="Back to top"
              className="ml-2 flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-primary to-accent text-white shadow-lg shadow-primary/30 transition-transform hover:-translate-y-1"
            >
              <ArrowUp size={17} />
            </button>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-3 border-t border-white/[0.06] pt-7 md:flex-row md:items-center">
          <p className="font-mono text-[11px] text-slate-500">
            © {new Date().getFullYear()} Sabreena Khan. All rights reserved.
          </p>
          <p className="font-mono text-[11px] text-slate-600">
            Designed &amp; engineered with MERN precision.
          </p>
        </div>
      </div>
    </footer>
  );
}
