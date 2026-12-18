import { motion } from "framer-motion";
import { Award, ExternalLink, GraduationCap } from "lucide-react";
import { certifications, educationList } from "@/lib/data";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  const primaryEdus = educationList.filter((e) => !e.compact);
  const compactEdu = educationList.find((e) => e.compact);

  return (
    <section
      id="education"
      className="ds-section border-t border-[var(--border)]"
    >
      <div className="ds-container">
        <SectionHeading
          eyebrow="Credentials"
          title="Education & certifications"
          description="Academic foundation in Information Technology paired with verified web and JavaScript credentials."
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
        >
          {/* Education Strip */}
          <SpotlightCard className="lg:col-span-6 h-full p-6">
            <div className="flex flex-col justify-between h-full gap-4">
              <div>
                <div className="flex items-center gap-2.5 mb-5">
                  <span className="inline-flex h-8 w-8 items-center justify-center rounded-[12px] border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-secondary)]">
                    <GraduationCap className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="text-base font-semibold text-[var(--text-primary)]">
                      Education
                    </h3>
                    <p className="font-mono text-xs text-[var(--text-muted)]">
                      Academic Foundation
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  {primaryEdus.map((edu, idx) => (
                    <div
                      key={edu.degree}
                      className="rounded-[12px] border border-[var(--border)] bg-[var(--surface-2)] p-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3"
                    >
                      <div>
                        <h4 className="text-sm font-semibold text-[var(--text-primary)]">
                          {edu.degree}
                        </h4>
                        <p className="text-xs text-[var(--text-secondary)] mt-1">
                          {edu.institution}
                        </p>
                      </div>
                      <span
                        className={
                          idx === 1
                            ? "ds-pill shrink-0 w-fit text-[var(--highlight)]"
                            : "ds-pill shrink-0 w-fit"
                        }
                      >
                        {edu.meta}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Single-line compressed 12th Commerce */}
              {compactEdu && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-4 py-2.5 text-xs">
                  <span className="font-medium text-[var(--text-secondary)] truncate">
                    {compactEdu.degree} ·{" "}
                    <span className="text-[var(--text-muted)] font-normal">
                      {compactEdu.institution}
                    </span>
                  </span>
                  <span className="font-mono text-xs text-[var(--text-muted)] shrink-0">
                    {compactEdu.meta}
                  </span>
                </div>
              )}
            </div>
          </SpotlightCard>

          {/* Certifications Strip */}
          <SpotlightCard className="lg:col-span-6 h-full p-6">
            <div className="flex items-center gap-2.5 mb-5">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-[12px] border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-secondary)]">
                <Award className="h-4 w-4" />
              </span>
              <div>
                <h3 className="text-base font-semibold text-[var(--text-primary)]">
                  Certifications
                </h3>
                <p className="font-mono text-xs text-[var(--text-muted)]">
                  Verified Credentials
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {certifications.map((cert) => (
                <div
                  key={cert.title}
                  className="flex items-center justify-between gap-3 rounded-[12px] border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[var(--text-primary)]">
                      {cert.title}
                    </p>
                    <p className="font-mono text-xs text-[var(--text-muted)] mt-0.5">
                      {cert.issuer} · {cert.year}
                    </p>
                  </div>
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Verify ${cert.title} credential on ${cert.issuer}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--border)] bg-transparent px-3 py-1 font-mono text-xs text-[var(--accent)] hover:border-[var(--accent)] transition-colors duration-200"
                  >
                    Credential
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              ))}
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
