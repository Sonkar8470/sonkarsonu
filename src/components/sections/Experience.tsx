import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin, TrendingUp } from "lucide-react";
import { experiences } from "@/lib/data";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { SectionHeading } from "./SectionHeading";

const CORE_TECH = new Set([
  "React",
  "Next.js",
  "TypeScript",
  "NestJS",
  "PostgreSQL",
  "Neo4j",
]);

export function Experience() {
  return (
    <section
      id="experience"
      className="ds-section border-t border-[var(--border)]"
    >
      <div className="ds-container">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've shipped production code"
          description="Hands-on engineering across HealthTech TWA/PWA, full-stack fintech systems, HRMS automation, and data analytics."
        />

        <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-[7px] sm:before:left-[9px] before:top-3 before:bottom-3 before:w-px before:bg-[var(--border)]">
          {experiences.map((exp, idx) => (
            <motion.div
              key={`${exp.company}-${exp.duration}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: "easeOut",
              }}
              className="relative"
            >
              {/* Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute -left-6 sm:-left-8 top-7 flex h-4 w-4 items-center justify-center rounded-full bg-[var(--bg)] border border-[var(--border-hover)]"
              >
                <span
                  className={
                    idx === 0
                      ? "h-1.5 w-1.5 rounded-full bg-[var(--success)]"
                      : "h-1.5 w-1.5 rounded-full bg-[var(--text-muted)]"
                  }
                />
              </span>

              <SpotlightCard className="p-6 sm:p-7">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 pb-4 border-b border-[var(--border)]">
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-xs text-[var(--text-muted)] mb-1.5">
                      <Briefcase className="h-3.5 w-3.5" />
                      {exp.type}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-[var(--text-secondary)] mt-0.5">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-wrap md:flex-col md:items-end gap-2 text-xs text-[var(--text-muted)] font-mono">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1 text-[var(--text-secondary)]">
                      <Calendar className="h-3.5 w-3.5" />
                      {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {exp.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-base text-[var(--text-secondary)] leading-[1.65]"
                    >
                      <span className="mt-2.5 h-1.5 w-1.5 rounded-full bg-[var(--text-muted)] shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Impact Line */}
                <div className="mt-4 flex items-start gap-2.5 rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-xs sm:text-sm text-[var(--text-secondary)]">
                  <TrendingUp className="h-4 w-4 mt-0.5 shrink-0 text-[var(--text-muted)]" />
                  <span>
                    <strong className="font-mono text-xs text-[var(--text-primary)] mr-2">
                      Impact:
                    </strong>
                    {exp.impact}
                  </span>
                </div>

                <div className="mt-5 pt-4 border-t border-[var(--border)] flex flex-wrap gap-1.5">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className={
                        CORE_TECH.has(tech) ? "ds-pill-core" : "ds-pill"
                      }
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
