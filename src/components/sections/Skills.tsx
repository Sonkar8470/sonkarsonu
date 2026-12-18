import { motion } from "framer-motion";
import { Code2, Database, Layout, Server, Sparkles } from "lucide-react";
import { skillCategories, type SkillCategory } from "@/lib/data";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { SectionHeading } from "./SectionHeading";

const iconMap: Record<SkillCategory["iconName"], React.ElementType> = {
  code: Code2,
  layout: Layout,
  server: Server,
  sparkles: Sparkles,
  database: Database,
};

export function Skills() {
  return (
    <section id="skills" className="ds-section border-t border-[var(--border)]">
      <div className="ds-container">
        <SectionHeading
          eyebrow="Technical Skills"
          title="Core stack & production tooling"
          description="Core production technologies are tinted in accent; supporting tools and infrastructure use neutral surface pills."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 auto-rows-fr">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.iconName];

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: idx * 0.06,
                  ease: "easeOut",
                }}
                className="h-full"
              >
                <SpotlightCard className="h-full p-6 sm:p-7">
                  <div className="flex flex-col h-full gap-5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-lg font-semibold text-[var(--text-primary)]">
                          {category.title}
                        </h3>
                        <p className="text-sm text-[var(--text-muted)] mt-0.5">
                          {category.subtitle}
                        </p>
                      </div>
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[12px] border border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-secondary)]">
                        <Icon className="h-4 w-4" />
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {category.items.map((skill) => (
                        <span
                          key={skill.name}
                          className={skill.core ? "ds-pill-core" : "ds-pill"}
                        >
                          {skill.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
