import { motion } from "framer-motion";
import { ExternalLink, ArrowUpRight } from "lucide-react";
import { projects } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export const Projects = () => (
  <section id="projects" className="section-padding relative">
    <div className="container max-w-6xl">
      <SectionHeading
        eyebrow="04 / Projects"
        title="Featured Projects"
        description="Production systems I've shipped and continue to support."
      />

      <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
        {projects.map((p, i) => (
          <motion.a
            key={p.title}
            href={p.url}
            target="_blank"
            rel="noopener noreferrer"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: i * 0.1 }}
            whileHover={{ y: -6 }}
            className="group relative glass-card p-7 md:p-8 overflow-hidden hover:border-primary/40 transition-all duration-500"
          >
            {/* Gradient hover overlay */}
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
              <div className="absolute -top-20 -right-20 w-60 h-60 bg-primary/20 rounded-full blur-3xl" />
              <div className="absolute -bottom-20 -left-20 w-60 h-60 bg-secondary/20 rounded-full blur-3xl" />
            </div>

            <div className="relative z-10">
              <div className="flex items-start justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-primary flex items-center justify-center font-bold text-primary-foreground shadow-glow">
                  {String(i + 1).padStart(2, "0")}
                </div>
                <ArrowUpRight className="w-5 h-5 text-muted-foreground group-hover:text-primary group-hover:rotate-12 transition-all" />
              </div>

              <h3 className="text-2xl font-semibold mb-3 group-hover:text-gradient transition-colors">
                {p.title}
              </h3>
              <p className="text-muted-foreground text-sm md:text-base leading-relaxed mb-6">
                {p.description}
              </p>

              <div className="flex flex-wrap gap-2 mb-5">
                {p.stack.map((s) => (
                  <span
                    key={s}
                    className="font-mono text-xs px-2.5 py-1 rounded-md bg-white/5 text-foreground/70 border border-white/10"
                  >
                    {s}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-2 text-sm text-primary font-medium">
                <ExternalLink className="w-4 h-4" />
                Visit Live Site
              </div>
            </div>
          </motion.a>
        ))}
      </div>
    </div>
  </section>
);
