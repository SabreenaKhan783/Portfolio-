"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";

const links = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Skills", href: "#skills" },
  { name: "Projects", href: "#projects" },
  { name: "Experience", href: "#experience" },
  { name: "Process", href: "#process" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    links.forEach(({ href }) => {
      const el = document.querySelector(href);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <motion.div
        style={{ scaleX: progress }}
        className="fixed inset-x-0 top-0 z-[150] h-[2px] origin-left bg-gradient-to-r from-primary-light via-secondary-light to-accent-light"
      />
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 2.9, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-5 z-[140] flex justify-center px-4"
      >
        <nav
          className={`flex w-full max-w-4xl items-center justify-between gap-4 rounded-full border px-4 py-2.5 transition-all duration-500 md:px-6 ${
            scrolled
              ? "glass-strong shadow-[0_10px_40px_rgba(0,0,0,0.45)]"
              : "border-white/[0.07] bg-white/[0.02] backdrop-blur-md"
          }`}
          aria-label="Primary"
        >
          <a
            href="#home"
            className="group flex items-center gap-2.5"
            aria-label="Sabreena Khan — home"
          >
            <span className="relative flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-gradient-to-br from-primary to-accent font-display text-sm font-bold text-white shadow-lg shadow-primary/30 transition-transform duration-300 group-hover:rotate-6">
              SK
            </span>
            <span className="hidden font-display text-sm font-semibold tracking-wide text-white sm:block">
              Sabreena<span className="text-primary-light">.dev</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {links.map(({ name, href }) => (
              <li key={name}>
                <a
                  href={href}
                  className={`relative rounded-full px-3.5 py-2 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors ${
                    active === href.slice(1)
                      ? "text-white"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {active === href.slice(1) && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full border border-primary-light/30 bg-primary/15"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    />
                  )}
                  <span className="relative">{name}</span>
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setOpen((v) => !v)}
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-200 transition-colors hover:border-primary-light/50 lg:hidden"
            >
              {open ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </nav>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[130] flex flex-col items-center justify-center bg-ink/95 backdrop-blur-2xl lg:hidden"
          >
            <ul className="flex flex-col items-center gap-2">
              {links.map(({ name, href }, i) => (
                <motion.li
                  key={name}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.08 * i, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <a
                    href={href}
                    onClick={() => setOpen(false)}
                    className={`block py-3 font-display text-3xl font-bold tracking-tight transition-colors ${
                      active === href.slice(1)
                        ? "text-transparent bg-clip-text bg-gradient-to-r from-primary-light to-secondary-light"
                        : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {name}
                  </a>
                </motion.li>
              ))}
            </ul>
            <motion.a
              href="#contact"
              onClick={() => setOpen(false)}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.5 }}
              className="mt-10 rounded-full bg-gradient-to-r from-primary to-accent px-8 py-3.5 font-display text-sm font-semibold text-white"
            >
              Let&apos;s Connect
            </motion.a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
