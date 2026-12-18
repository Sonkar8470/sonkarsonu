import { motion } from "framer-motion";
import { ArrowRight, Github, Linkedin, Mail } from "lucide-react";
import { personalInfo } from "@/lib/data";

export function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-[92vh] flex items-center pt-28 pb-20 overflow-hidden border-b border-white/[0.06]"
    >
      {/* Background image layer with dark gradient fade on the left for crisp typography */}
      <div className="pointer-events-none absolute inset-0 z-0">
        <img
          src="/assets/hero-bg.png"
          alt=""
          aria-hidden="true"
          className="h-full w-full object-cover object-right opacity-45"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07090F] via-[#07090F]/90 to-[#07090F]/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07090F] via-transparent to-[#07090F]/70" />
        <div className="absolute inset-0 subtle-grid opacity-40" />
      </div>

      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]"
      />

      <div className="container relative z-10 max-w-6xl">
        <div className="max-w-3xl">
          {/* Status Pill */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="inline-flex items-center gap-2.5 rounded-full border border-cyan-400/25 bg-cyan-500/[0.08] px-3.5 py-1.5 mb-7"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400" />
            </span>
            <span className="font-mono text-xs font-medium text-cyan-200">
              {personalInfo.availability}
            </span>
          </motion.div>

          {/* Editorial Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[4rem] font-bold tracking-[-0.035em] leading-[1.08] text-slate-50"
          >
            {personalInfo.name}{" "}
            <span className="text-slate-500 font-normal">—</span>{" "}
            <span className="text-gradient-accent">
              {personalInfo.headlineRole}
            </span>{" "}
            <span className="text-slate-200 font-semibold">
              {personalInfo.headlineSummary}
            </span>
          </motion.h1>

          {/* Concise Subheadline */}
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="mt-6 max-w-2xl text-base sm:text-lg text-slate-400 leading-relaxed"
          >
            {personalInfo.subheadline}
          </motion.p>

          {/* CTAs & Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-xl bg-slate-50 px-5 py-3 text-sm font-semibold text-[#07090F] shadow-[0_0_30px_-8px_rgba(6,182,212,0.55)] hover:bg-cyan-300 transition-all"
            >
              View Projects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-white/[0.03] px-5 py-3 text-sm font-medium text-slate-200 hover:bg-white/[0.07] hover:border-white/[0.2] transition-all"
            >
              Contact Me
            </a>

            <div className="flex items-center gap-2 sm:ml-2">
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0D111A] text-slate-400 hover:text-cyan-300 hover:border-cyan-400/30 transition-colors"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0D111A] text-slate-400 hover:text-slate-100 hover:border-white/[0.2] transition-colors"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                aria-label="Email Sonu Sonkar"
                className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0D111A] text-slate-400 hover:text-indigo-300 hover:border-indigo-400/30 transition-colors"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
