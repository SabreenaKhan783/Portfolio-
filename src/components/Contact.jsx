import React, { useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from "@emailjs/browser";
import { Mail, FileText, Github, Linkedin, Send, CheckCircle2 } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });

  const [status, setStatus] = useState("idle");

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const sendEmail = (e) => {
    e.preventDefault();

    setStatus("sending");

    emailjs.send(
      "service_1hxgznf",
      "template_ukom3mj",
      formData,
      "CRb370AMruPfxV_2w"
    )
      .then(() => {

        setStatus("success");

        setFormData({
          name: "",
          email: "",
          message: ""
        });

        setTimeout(() => {
          setStatus("idle");
        }, 3000);

      })
      .catch((error) => {
        console.log("FAILED...", error);
        setStatus("idle");
      });

  }
  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
      {/* Scroll Reveal Container */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="space-y-16"
      >
        {/* Header Title */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-primary/20 dark:border-primary/20 light:border-primary/10 bg-primary/5 dark:bg-primary/5 light:bg-primary/5">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-ping" />
            <span className="font-mono text-[10px] text-primary dark:text-primary-light light:text-primary uppercase tracking-widest font-semibold">
              Available for Freelance & Roles
            </span>
          </div>
          <h2 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-slate-100 md:text-5xl">
            Let's Build Something <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Extraordinary</span>
          </h2>
          <p className="mx-auto max-w-xl font-sans text-base text-slate-600 dark:text-slate-400">
            Have a project concept or need a full-stack engineering asset? Shoot me a message and I'll get back to you within 24 hours.
          </p>
        </div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start max-w-5xl mx-auto">

          {/* Column 1: Form Card */}
          <div className="lg:col-span-7 glass-card rounded-squircle p-8 border border-white/10 dark:border-white/10 light:border-slate-200/50 shadow-xl shadow-primary/5">
            <form onSubmit={sendEmail} className="space-y-6">

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Name Input */}
                <div className="space-y-2">
                  <label className="block font-mono text-[10px] font-semibold text-slate-400 dark:text-slate-400 light:text-slate-500 uppercase tracking-wider ml-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="Sabreena Khan"
                    className="w-full rounded-xl border border-slate-200/70 bg-white/80 px-4.5 py-3.5 text-sm text-slate-800 transition-all placeholder:text-slate-500 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10 dark:border-white/10 dark:bg-slate-950/40 dark:text-slate-200 dark:placeholder:text-slate-600 dark:focus:ring-primary/20"
                  />
                </div>

                {/* Email Input */}
                <div className="space-y-2">
                  <label className="block font-mono text-[10px] font-semibold text-slate-400 dark:text-slate-400 light:text-slate-500 uppercase tracking-wider ml-1">
                    Your Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="hello@sabreena.dev"
                    className="w-full rounded-xl border border-slate-200/70 bg-white/80 px-4.5 py-3.5 text-sm text-slate-800 transition-all placeholder:text-slate-500 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10 dark:border-white/10 dark:bg-slate-950/40 dark:text-slate-200 dark:placeholder:text-slate-600 dark:focus:ring-primary/20"
                  />
                </div>
              </div>

              {/* Message Input */}
              <div className="space-y-2">
                <label className="block font-mono text-[10px] font-semibold text-slate-400 dark:text-slate-400 light:text-slate-500 uppercase tracking-wider ml-1">
                  Your Message
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell me about your project, target milestones, and tech stack details..."
                  className="w-full resize-none rounded-xl border border-slate-200/70 bg-white/80 px-4.5 py-3.5 text-sm text-slate-800 transition-all placeholder:text-slate-500 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/10 dark:border-white/10 dark:bg-slate-950/40 dark:text-slate-200 dark:placeholder:text-slate-600 dark:focus:ring-primary/20"
                />
              </div>

              {/* Submit Button */}
              <motion.button
                type="submit"
                disabled={status !== 'idle'}
                whileHover={{ scale: status === 'idle' ? 1.02 : 1 }}
                whileTap={{ scale: status === 'idle' ? 0.98 : 1 }}
                className={`w-full py-4 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 ${status === 'success'
                  ? 'bg-emerald-500 shadow-lg shadow-emerald-500/20'
                  : 'bg-gradient-to-r from-primary to-secondary shadow-lg shadow-primary/20 hover:shadow-primary/35'
                  }`}
              >
                {status === 'idle' && (
                  <>
                    <span>Send Message</span>
                    <Send size={15} />
                  </>
                )}
                {status === 'sending' && (
                  <>
                    <span className="h-4 w-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                    <span>Delivering...</span>
                  </>
                )}
                {status === 'success' && (
                  <>
                    <CheckCircle2 size={16} />
                    <span>Message Dispatched!</span>
                  </>
                )}
              </motion.button>
            </form>
          </div>

          {/* Column 2: Connections & Map */}
          <div className="lg:col-span-5 space-y-8">
            {/* Quick Connect Cards */}
            <div className="glass-card rounded-squircle p-8 border border-white/10 dark:border-white/10 light:border-slate-200/50 space-y-6">
              <h3 className="text-lg font-bold text-slate-900 dark:text-slate-100">Direct Connect</h3>

              <div className="space-y-4">
                <a
                  href="mailto:sabreenakhan698@gmail.com"
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-900/30 dark:hover:bg-slate-900/30 light:hover:bg-slate-100 border border-transparent hover:border-white/5 dark:hover:border-white/5 light:hover:border-slate-200 transition-all group"
                >
                  <div className="p-3 rounded-lg bg-primary/10 text-primary group-hover:scale-105 transition-transform flex items-center justify-center">
                    <Mail size={18} />
                  </div>
                  <div>
                    <span className="block font-mono text-[9px] font-semibold text-slate-500 uppercase tracking-widest">GMAIL</span>
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">sabreenakhan698@gmail.com</span>
                  </div>
                </a>

                <a
                  href="/Resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-900/30 dark:hover:bg-slate-900/30 light:hover:bg-slate-100 border border-transparent hover:border-white/5 dark:hover:border-white/5 light:hover:border-slate-200 transition-all group"
                >
                  <div className="p-3 rounded-lg bg-secondary/10 text-secondary group-hover:scale-105 transition-transform flex items-center justify-center">
                    <FileText size={18} />
                  </div>
                  <div>
                    <span className="block font-mono text-[9px] font-semibold text-slate-500 uppercase tracking-widest">RESUME</span>
                    <span className="text-sm font-semibold text-slate-800 dark:text-slate-200">Download Resume</span>
                  </div>
                </a>
              </div>
            </div>

            {/* Social Grids */}
            <div className="grid grid-cols-2 gap-4">
              <a
                href="https://github.com/SabreenaKhan783"
                className="glass-card p-6 rounded-xl flex flex-col items-center justify-center gap-2 group hover:bg-slate-900/40 dark:hover:bg-slate-900/40 light:hover:bg-slate-50 border border-white/10 dark:border-white/10 light:border-slate-200/50 transition-all"
              >
                <div className="p-3 rounded-full bg-white/5 dark:bg-white/5 light:bg-slate-200/50 text-slate-400 group-hover:text-primary transition-all">
                  <Github size={24} />
                </div>
                <span className="font-mono text-[10px] font-bold text-slate-400 uppercase tracking-wider">GITHUB</span>
              </a>

              <a
                href="https://www.linkedin.com/in/sabreena-khan-b393b0377?utm_source=share_via&utm_content=profile&utm_medium=member_android"
                className="glass-card p-6 rounded-xl flex flex-col items-center justify-center gap-2 group hover:bg-slate-900/40 dark:hover:bg-slate-900/40 light:hover:bg-slate-50 border border-white/10 dark:border-white/10 light:border-slate-200/50 transition-all"
              >
                <div className="p-3 rounded-full bg-white/5 dark:bg-white/5 light:bg-slate-200/50 text-slate-400 group-hover:text-secondary transition-all">
                  <Linkedin size={24} />
                </div>
                <span className="font-mono text-[10px] font-bold text-slate-400 uppercase tracking-wider">LINKEDIN</span>
              </a>
            </div>

          </div>

        </div>
      </motion.div>
    </section>
  );
}

export default Contact;
