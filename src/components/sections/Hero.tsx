import { motion } from "framer-motion";
import { ArrowRight, Download, Github, Linkedin, Mail, Terminal } from "lucide-react";
import { getEmailAddress, heroStats, personalInfo } from "@/lib/data";

export function Hero() {
  const emailAddress = getEmailAddress();

  return (
    <section
      id="hero"
      className="relative min-h-[88vh] flex items-center pt-28 pb-[72px] md:pb-[112px] overflow-hidden border-b border-[var(--border)]"
    >
      {/* Subtle radial gradients (8% accent, 8% accent-2) + <4% grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 ds-hero-bg"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 subtle-grid"
      />

      <div className="ds-container relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Copy & CTAs */}
          <div className="lg:col-span-7">
            {/* Status Pill */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface-1)] px-3.5 py-1.5 mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="relative inline-flex rounded-full h-2 w-2 bg-[var(--success)]" />
              </span>
              <span className="font-mono text-xs font-medium text-[var(--text-secondary)]">
                {personalInfo.availability}
              </span>
            </motion.div>

            {/* Fluid H1 with one gradient-highlighted word */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: "easeOut" }}
              className="text-[var(--text-primary)]"
            >
              Full Stack Developer building HealthTech, Fintech &amp; HRMS{" "}
              <span className="text-gradient-accent">products</span>.
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: "easeOut" }}
              className="mt-6 max-w-2xl text-base sm:text-[18px] text-[var(--text-secondary)] leading-[1.65]"
            >
              {personalInfo.subheadline}
            </motion.p>

            {/* CTAs & Socials */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: "easeOut" }}
              className="mt-8 flex flex-wrap items-center gap-3"
            >
              <a href="#projects" className="ds-btn-primary group">
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </a>

              <a href="#contact" className="ds-btn-secondary">
                Contact Me
              </a>

              <a
                href={personalInfo.resumeUrl}
                download="Sonu-Sonkar-Resume.pdf"
                className="ds-btn-secondary"
              >
                <Download className="h-4 w-4" />
                Download Résumé
              </a>

              <div className="flex items-center gap-2 sm:ml-1">
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Sonu Sonkar on LinkedIn"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-1)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200"
                >
                  <Linkedin className="h-4 w-4" />
                </a>
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Sonu Sonkar on GitHub"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-1)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200"
                >
                  <Github className="h-4 w-4" />
                </a>
                <a
                  href={`mailto:${emailAddress}`}
                  aria-label="Email Sonu Sonkar"
                  className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-1)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Profile + Terminal Stack Card & Stat Chips */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.24, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="ds-card p-5 sm:p-6">
              {/* Top Profile + Window Chrome */}
              <div className="flex items-center justify-between gap-4 pb-4 border-b border-[var(--border)]">
                <div className="flex items-center gap-3.5">
                  <div className="relative h-14 w-14 shrink-0 rounded-2xl p-[1px] border border-[var(--border)] bg-[var(--surface-2)]">
                    <img
                      src={personalInfo.profileImage}
                      alt="Sonu Sonkar profile portrait"
                      width={56}
                      height={56}
                      {...({ fetchpriority: "high" } as React.ImgHTMLAttributes<HTMLImageElement>)}
                      className="h-full w-full rounded-[15px] object-cover bg-[var(--bg)]"
                    />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[var(--text-primary)]">
                      {personalInfo.name}
                    </p>
                    <p className="font-mono text-xs text-[var(--text-muted)]">
                      CTL Lab · Navi Mumbai
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-hover)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-hover)]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-hover)]" />
                </div>
              </div>

              {/* Terminal Code Snippet */}
              <div className="mt-4 rounded-[12px] border border-[var(--border)] bg-[var(--bg)] p-4 font-mono text-xs leading-relaxed">
                <div className="flex items-center gap-2 text-[var(--text-muted)] mb-2.5 pb-2 border-b border-[var(--border)]">
                  <Terminal className="h-3.5 w-3.5" />
                  <span>sonu.stack.ts</span>
                </div>
                <pre className="overflow-x-auto text-[var(--text-secondary)]">
                  <code>
                    <span className="text-[var(--text-muted)]">export const</span>{" "}
                    <span className="text-[var(--accent)]">engineer</span> = {"{\n"}
                    {"  "}role:{" "}
                    <span className="text-[var(--text-primary)]">&quot;Full Stack Developer&quot;</span>,{"\n"}
                    {"  "}frontend: [
                    <span className="text-[var(--text-primary)]">&quot;React&quot;</span>,{" "}
                    <span className="text-[var(--text-primary)]">&quot;Next.js&quot;</span>,{" "}
                    <span className="text-[var(--text-primary)]">&quot;TS&quot;</span>],{"\n"}
                    {"  "}backend: [
                    <span className="text-[var(--text-primary)]">&quot;NestJS&quot;</span>,{" "}
                    <span className="text-[var(--text-primary)]">&quot;Node.js&quot;</span>],{"\n"}
                    {"  "}data: [
                    <span className="text-[var(--text-primary)]">&quot;PostgreSQL&quot;</span>,{" "}
                    <span className="text-[var(--text-primary)]">&quot;Neo4j&quot;</span>,{" "}
                    <span className="text-[var(--text-primary)]">&quot;Redis&quot;</span>],{"\n"}
                    {"  "}domains: [
                    <span className="text-[var(--text-secondary)]">&quot;HealthTech&quot;</span>,{" "}
                    <span className="text-[var(--text-secondary)]">&quot;Fintech&quot;</span>,{" "}
                    <span className="text-[var(--text-secondary)]">&quot;HRMS&quot;</span>]{"\n"}
                    {"}"};
                  </code>
                </pre>
              </div>

              {/* 3 Stat Chips */}
              <div className="mt-4 flex flex-wrap gap-2">
                {heroStats.map((stat, idx) => (
                  <span
                    key={stat}
                    className={
                      idx === 2
                        ? "ds-pill border-[var(--border)] text-[var(--highlight)]"
                        : "ds-pill"
                    }
                  >
                    {stat}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
