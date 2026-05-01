import { motion } from "framer-motion";
import { Briefcase, MapPin, Calendar } from "lucide-react";
import { experiences } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export const Experience = () => (
  <section id="experience" className="section-padding relative">
    <div className="container max-w-6xl">
      <SectionHeading
        eyebrow="03 / Experience"
        title="Work Experience"
        description="A timeline of building production systems."
      />

      <div className="relative">
        {/* Vertical line */}
        <div className="absolute left-4 md:left-6 top-0 bottom-0 w-px bg-gradient-to-b from-primary via-secondary to-transparent" />

        <div className="space-y-12">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="relative pl-14 md:pl-20"
            >
              {/* Dot */}
              <div className="absolute left-0 md:left-2 top-2 w-9 h-9 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow">
                <Briefcase className="w-4 h-4 text-primary-foreground" />
              </div>

              <div className="glass-card p-6 md:p-8 hover:border-primary/30 transition-colors">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <h3 className="text-xl md:text-2xl font-semibold">{exp.role}</h3>
                    <p className="text-primary-glow font-medium mt-1">{exp.company}</p>
                  </div>
                  <div className="flex flex-col sm:items-end gap-1 text-sm text-muted-foreground">
                    <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5" />{exp.duration}</span>
                    <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5" />{exp.location}</span>
                  </div>
                </div>

                <ul className="space-y-2 mb-5 text-foreground/80">
                  {exp.bullets.map((b, bi) => (
                    <li key={bi} className="flex gap-3">
                      <span className="text-primary mt-2 w-1 h-1 rounded-full bg-primary shrink-0" />
                      <span className="text-sm md:text-base">{b}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {exp.stack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-xs px-2.5 py-1 rounded-md bg-primary/10 text-primary-glow border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);
