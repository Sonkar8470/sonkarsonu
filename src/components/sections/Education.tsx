import { motion } from "framer-motion";
import { GraduationCap, Award } from "lucide-react";
import { education, certifications } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export const Education = () => (
  <section id="education" className="section-padding relative">
    <div className="container max-w-6xl">
      <SectionHeading
        eyebrow="05 / Education"
        title="Education & Learning"
      />

      <div className="grid lg:grid-cols-2 gap-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h3 className="flex items-center gap-2 font-mono text-sm uppercase tracking-wider text-muted-foreground mb-5">
            <GraduationCap className="w-4 h-4 text-primary" />
            Academics
          </h3>
          <div className="space-y-4">
            {education.map((edu, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-card p-5 hover:border-primary/30 transition-colors"
              >
                <div className="flex justify-between items-start gap-4 mb-1">
                  <h4 className="font-semibold text-foreground">{edu.degree}</h4>
                  <span className="font-mono text-xs text-primary-glow shrink-0">{edu.year}</span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">{edu.institution}</p>
                <span className="inline-block text-xs font-medium bg-primary/10 text-primary-glow border border-primary/20 px-2.5 py-1 rounded-md">
                  {edu.score}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h3 className="flex items-center gap-2 font-mono text-sm uppercase tracking-wider text-muted-foreground mb-5">
            <Award className="w-4 h-4 text-secondary" />
            Certifications
          </h3>
          <div className="space-y-3">
            {certifications.map((cert, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="glass-card p-4 flex items-center gap-4 hover:border-secondary/30 transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-secondary/30 to-primary/30 flex items-center justify-center shrink-0">
                  <Award className="w-5 h-5 text-primary-glow" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-foreground">{cert.name}</h4>
                  <p className="text-xs text-muted-foreground mt-0.5">{cert.issuer}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);
