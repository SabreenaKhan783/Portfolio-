"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import {
  Mail,
  FileText,
  Github,
  Linkedin,
  Send,
  CheckCircle2,
  Loader2,
  ArrowUpRight,
} from "lucide-react";
import Reveal from "@/components/animations/Reveal";
import Magnetic from "@/components/animations/MagneticButton";
import { site } from "@/data/site";

type Status = "idle" | "sending" | "success" | "error";

const inputCls =
  "w-full rounded-xl border border-white/10 bg-white/[0.03] px-4 py-3.5 text-sm text-slate-200 transition-all duration-300 placeholder:text-slate-600 hover:border-white/20 focus:border-primary-light/60 focus:bg-white/[0.05] focus:outline-none focus:ring-2 focus:ring-primary/20";

const labelCls =
  "mb-2 block font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-500";

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");

  const update = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [e.target.name]: e.target.value }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;
    setStatus("sending");
    try {
      await emailjs.send(
        "service_1hxgznf",
        "template_ukom3mj",
        {
          name: form.name,
          email: form.email,
          subject: form.subject,
          message: form.message,
        },
        "CRb370AMruPfxV_2w"
      );
      setStatus("success");
      setForm({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setStatus("idle"), 4000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 4000);
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-5 sm:px-6 py-28 md:px-12 md:py-40"
    >
      {/* ambient background */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[34rem] w-[54rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/12 blur-[150px]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-secondary/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl">
        {/* Header */}
        <Reveal>
          <div className="text-center">
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-4 py-1.5"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.28em] text-emerald-300">
                Available for freelance &amp; roles
              </span>
            </motion.span>

            <h2 className="mt-8 font-display text-[11vw] font-bold leading-[0.95] tracking-tight text-white sm:text-7xl md:text-8xl">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "110%" }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                  className="block"
                >
                  LET&apos;S CREATE
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "110%" }}
                  whileInView={{ y: 0 }}
                  viewport={{ once: true, margin: "-10%" }}
                  transition={{
                    delay: 0.12,
                    duration: 0.9,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="block bg-gradient-to-r from-primary-light via-white to-secondary-light bg-clip-text text-transparent"
                >
                  SOMETHING GREAT
                </motion.span>
              </span>
            </h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.35, duration: 0.8 }}
              className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-400"
            >
              Have a project concept or need a full-stack engineering asset?
              Send a message and I&apos;ll get back to you.
            </motion.p>
          </div>
        </Reveal>

        <div className="mt-16 grid gap-8 lg:grid-cols-12">
          {/* Form card with animated gradient border */}
          <Reveal className="lg:col-span-7" delay={0.1}>
            <div className="relative">
              {/* rotating gradient border */}
              <div
                aria-hidden
                className="absolute -inset-px rounded-[1.6rem] bg-gradient-to-r from-primary-light/60 via-transparent to-secondary-light/60 opacity-60 [background-size:300%_300%] animate-[spin_8s_linear_infinite]"
                style={{
                  background:
                    "conic-gradient(from 0deg, rgba(167,139,250,0.7), rgba(56,189,248,0.5), transparent 30%, transparent 70%, rgba(167,139,250,0.7))",
                  animation: "spin 7s linear infinite",
                  WebkitMask:
                    "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
                  WebkitMaskComposite: "xor",
                  maskComposite: "exclude",
                  padding: "1px",
                }}
              />
              <form
                onSubmit={submit}
                className="relative rounded-[1.6rem] bg-graphite-2/90 p-5 backdrop-blur-xl sm:p-7 md:p-9"
              >
                <div className="grid gap-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className={labelCls}>
                      Full Name
                    </label>
                    <input
                      id="name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={update}
                      placeholder="Your name"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className={labelCls}>
                      Email
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={update}
                      placeholder="you@example.com"
                      className={inputCls}
                    />
                  </div>
                </div>

                <div className="mt-6">
                  <label htmlFor="subject" className={labelCls}>
                    Subject
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={update}
                    placeholder="Project inquiry, collaboration, opportunity…"
                    className={inputCls}
                  />
                </div>

                <div className="mt-6">
                  <label htmlFor="message" className={labelCls}>
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={form.message}
                    onChange={update}
                    placeholder="Tell me about your project, goals, and timeline…"
                    className={`${inputCls} resize-none`}
                  />
                </div>

                <Magnetic className="mt-8">
                  <motion.button
                    type="submit"
                    disabled={status === "sending"}
                    whileTap={{ scale: 0.98 }}
                    className={`group relative flex w-full items-center justify-center gap-2.5 overflow-hidden rounded-xl py-4 font-display text-sm font-bold transition-all duration-300 ${
                      status === "success"
                        ? "bg-emerald-500 text-white"
                        : status === "error"
                          ? "bg-red-500/90 text-white"
                          : "bg-gradient-to-r from-primary via-accent to-secondary text-white shadow-xl shadow-primary/25 hover:shadow-primary/50"
                    }`}
                  >
                    {status === "idle" && (
                      <>
                        <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/25 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                        Send Message
                        <Send size={15} className="transition-transform group-hover:translate-x-1" />
                      </>
                    )}
                    {status === "sending" && (
                      <>
                        <Loader2 size={15} className="animate-spin" /> Sending…
                      </>
                    )}
                    {status === "success" && (
                      <>
                        <CheckCircle2 size={16} /> Message sent — talk soon!
                      </>
                    )}
                    {status === "error" && (
                      <>Something went wrong — please try again</>
                    )}
                  </motion.button>
                </Magnetic>
              </form>
            </div>
          </Reveal>

          {/* Side panel */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            <Reveal delay={0.18}>
              <div className="glass flex h-full flex-col justify-between rounded-3xl p-5 transition-shadow duration-300 hover:shadow-[0_24px_80px_-30px_rgba(124,58,237,0.45)] sm:p-7">
                <div>
                  <h3 className="font-display text-lg font-semibold text-white">
                    Prefer a direct line?
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    Reach out on any channel — I&apos;m happy to discuss
                    freelance projects, internships, or full-time roles.
                  </p>
                </div>

                <div className="mt-8 space-y-3">
                  <a
                    href={`mailto:${site.email}`}
                    className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 transition-all hover:border-primary-light/40 hover:bg-primary/5"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary-light transition-transform group-hover:scale-110">
                      <Mail size={19} />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[9px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                        Email
                      </span>
                      <span className="block truncate text-sm font-medium text-slate-200">
                        {site.email}
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="ml-auto shrink-0 text-slate-600 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary-light"
                    />
                  </a>

                  <a
                    href={site.resume}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border border-white/[0.07] bg-white/[0.02] p-4 transition-all hover:border-secondary-light/40 hover:bg-secondary/5"
                  >
                    <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-secondary/10 text-secondary-light transition-transform group-hover:scale-110">
                      <FileText size={19} />
                    </span>
                    <span>
                      <span className="block font-mono text-[9px] font-semibold uppercase tracking-[0.22em] text-slate-500">
                        Resume
                      </span>
                      <span className="block text-sm font-medium text-slate-200">
                        Download PDF
                      </span>
                    </span>
                    <ArrowUpRight
                      size={16}
                      className="ml-auto shrink-0 text-slate-600 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-secondary-light"
                    />
                  </a>
                </div>
              </div>
            </Reveal>

            <div className="grid grid-cols-2 gap-4">
              {[
                { name: "GitHub", href: site.github, icon: Github },
                { name: "LinkedIn", href: site.linkedin, icon: Linkedin },
              ].map(({ name, href, icon: Icon }, i) => (
                <Reveal key={name} delay={0.26 + i * 0.08}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="glass group flex flex-col items-center gap-3 rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary-light/30"
                  >
                    <span className="flex h-12 w-12 items-center justify-center rounded-full bg-white/[0.04] text-slate-400 transition-all group-hover:scale-110 group-hover:bg-primary/15 group-hover:text-primary-light">
                      <Icon size={22} />
                    </span>
                    <span className="font-mono text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400 transition-colors group-hover:text-white">
                      {name}
                    </span>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
