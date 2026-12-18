import { motion } from "framer-motion";
import { Code2, Database, Layout, Server, Sparkles } from "lucide-react";
import { skillCategories, type SkillCategory } from "@/lib/data";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { cn } from "@/lib/utils";

const iconMap: Record<SkillCategory["iconName"], React.ElementType> = {
  code: Code2,
  layout: Layout,
  server: Server,
  sparkles: Sparkles,
  database: Database,
};

const gridSpanMap: Record<string, string> = {
  languages: "md:col-span-6 lg:col-span-5",
  frontend: "md:col-span-6 lg:col-span-7",
  backend: "md:col-span-6 lg:col-span-6",
  "databases-tools": "md:col-span-6 lg:col-span-6",
};

export function Skills() {
  return (
    <section id="skills" className="pb-24 pt-2">
      <div className="container max-w-6xl">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
          {skillCategories.map((category, idx) => {
            const Icon = iconMap[category.iconName];
            const isCyan = category.accent === "cyan";

            return (
              <motion.div
                key={category.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn("col-span-1", gridSpanMap[category.id])}
              >
                <SpotlightCard
                  spotlightColor={
                    isCyan
                      ? "rgba(6, 182, 212, 0.16)"
                      : "rgba(99, 102, 241, 0.18)"
                  }
                  className="h-full p-6"
                >
                  <div className="flex items-start justify-between gap-3 mb-5">
                    <div>
                      <h3 className="text-base font-semibold text-slate-100">
                        {category.title}
                      </h3>
                      <p className="text-xs text-slate-400 mt-0.5">
                        {category.subtitle}
                      </p>
                    </div>
                    <span
                      className={cn(
                        "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border",
                        isCyan
                          ? "border-cyan-400/20 bg-cyan-500/10 text-cyan-300"
                          : "border-indigo-400/20 bg-indigo-500/10 text-indigo-300"
                      )}
                    >
                      <Icon className="h-4 w-4" />
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {category.items.map((skill) => (
                      <span
                        key={skill}
                        className="inline-flex items-center rounded-lg border border-white/[0.08] bg-white/[0.03] px-2.5 py-1 font-mono text-xs text-slate-300 hover:border-cyan-400/30 hover:text-slate-100 transition-colors"
                      >
                        {skill}
                      </span>
                    ))}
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
