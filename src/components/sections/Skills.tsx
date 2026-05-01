import { motion } from "framer-motion";
import { skills } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

const categoryColors: Record<string, string> = {
  Languages: "from-blue-500/20 to-cyan-500/20 border-blue-400/30 text-blue-200",
  Frameworks: "from-violet-500/20 to-fuchsia-500/20 border-violet-400/30 text-violet-200",
  Databases: "from-emerald-500/20 to-teal-500/20 border-emerald-400/30 text-emerald-200",
  Tools: "from-amber-500/20 to-orange-500/20 border-amber-400/30 text-amber-200",
  Concepts: "from-rose-500/20 to-pink-500/20 border-rose-400/30 text-rose-200",
};

export const Skills = () => (
  <section id="skills" className="section-padding relative">
    <div className="container max-w-6xl">
      <SectionHeading
        eyebrow="02 / Skills"
        title="Tech Stack"
        description="The tools and technologies I use to bring ideas to production."
      />

      <div className="space-y-8">
        {skills.map((group, gi) => (
          <motion.div
            key={group.category}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.4, delay: gi * 0.05 }}
            className="glass-card p-6 md:p-8"
          >
            <h3 className="font-mono text-sm uppercase tracking-wider text-muted-foreground mb-4">
              {group.category}
            </h3>
            <div className="flex flex-wrap gap-3">
              {group.items.map((skill, i) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.2, delay: i * 0.03 }}
                  whileHover={{ y: -3, scale: 1.05 }}
                  className={`bg-gradient-to-br ${categoryColors[group.category]} backdrop-blur-sm border rounded-full px-4 py-2 text-sm font-medium cursor-default transition-shadow hover:shadow-glow`}
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);
