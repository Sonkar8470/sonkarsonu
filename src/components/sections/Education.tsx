import { motion } from "framer-motion";
import { Award, GraduationCap } from "lucide-react";
import { certifications, educationList } from "@/lib/data";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function Education() {
  return (
    <section id="education" className="pb-24">
      <div className="container max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-4"
        >
          {/* Education Strip */}
          <SpotlightCard className="lg:col-span-7 p-6">
            <div className="flex items-center gap-2.5 mb-5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/20 bg-cyan-500/10 text-cyan-300">
                <GraduationCap className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-slate-100">
                  Education
                </h3>
                <p className="font-mono text-[11px] text-slate-400">
                  Academic Foundation
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {educationList.map((edu) => (
                <div
                  key={edu.degree}
                  className="rounded-xl border border-white/[0.07] bg-white/[0.02] p-4 flex flex-col justify-between gap-3"
                >
                  <div>
                    <h4 className="text-sm font-semibold text-slate-100">
                      {edu.degree}
                    </h4>
                    <p className="text-xs text-slate-400 mt-1 leading-relaxed">
                      {edu.institution}
                    </p>
                  </div>
                  <span className="inline-flex w-fit rounded-md border border-cyan-400/20 bg-cyan-500/10 px-2.5 py-0.5 font-mono text-[11px] text-cyan-300">
                    {edu.meta}
                  </span>
                </div>
              ))}
            </div>
          </SpotlightCard>

          {/* Certifications Strip */}
          <SpotlightCard
            spotlightColor="rgba(99, 102, 241, 0.18)"
            className="lg:col-span-5 p-6"
          >
            <div className="flex items-center gap-2.5 mb-5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-indigo-400/20 bg-indigo-500/10 text-indigo-300">
                <Award className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-slate-100">
                  Certifications
                </h3>
                <p className="font-mono text-[11px] text-slate-400">
                  Verified Credentials
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.07] bg-white/[0.02] px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-medium text-slate-100">
                      {cert.title}
                    </p>
                    <p className="font-mono text-[11px] text-slate-400 mt-0.5">
                      {cert.issuer}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-md border border-indigo-400/25 bg-indigo-500/10 px-2 py-0.5 font-mono text-[11px] text-indigo-300">
                    {cert.year}
                  </span>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
