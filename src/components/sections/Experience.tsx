import { motion } from "framer-motion";
import { Briefcase, Calendar, MapPin } from "lucide-react";
import { experiences } from "@/lib/data";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section
      id="experience"
      className="py-24 md:py-28 border-t border-white/[0.06]"
    >
      <div className="container max-w-6xl">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've shipped production code"
          description="Hands-on engineering across full-stack fintech systems, HRMS automation, and data analytics."
        />

        <div className="relative pl-6 sm:pl-8 space-y-6 before:absolute before:left-[7px] sm:before:left-[9px] before:top-3 before:bottom-3 before:w-px before:bg-gradient-to-b before:from-cyan-400/60 before:via-indigo-500/40 before:to-transparent">
          {experiences.map((exp, idx) => (
            <motion.div
              key={`${exp.company}-${exp.duration}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.45,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative"
            >
              {/* Glowing Timeline Node */}
              <span
                aria-hidden="true"
                className="absolute -left-6 sm:-left-8 top-7 flex h-4 w-4 items-center justify-center rounded-full bg-[#07090F] border border-cyan-400/60 shadow-[0_0_16px_rgba(6,182,212,0.7)]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
              </span>

              <SpotlightCard className="p-6 sm:p-7">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 pb-4 border-b border-white/[0.07]">
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-cyan-400 mb-1.5">
                      <Briefcase className="h-3.5 w-3.5" />
                      {exp.type}
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-slate-50">
                      {exp.role}
                    </h3>
                    <p className="text-sm font-medium text-slate-300 mt-0.5">
                      {exp.company}
                    </p>
                  </div>

                  <div className="flex flex-wrap md:flex-col md:items-end gap-2 text-xs text-slate-400 font-mono">
                    <span className="inline-flex items-center gap-1.5 rounded-md border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 text-slate-200">
                      <Calendar className="h-3.5 w-3.5 text-cyan-400" />
                      {exp.duration}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <MapPin className="h-3.5 w-3.5 text-indigo-400" />
                      {exp.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {exp.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-slate-300 leading-relaxed"
                    >
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-cyan-400/80 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-5 pt-4 border-t border-white/[0.06] flex flex-wrap gap-1.5">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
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
