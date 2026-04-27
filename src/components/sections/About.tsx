import { motion } from "framer-motion";
import { MapPin, Sparkles } from "lucide-react";
import { aboutText, stats, personalInfo } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";

export const About = () => (
  <section id="about" className="section-padding relative">
    <div className="container max-w-6xl">
      <SectionHeading eyebrow="01 / About" title="About Me" />

      <div className="grid lg:grid-cols-5 gap-12 items-start">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="lg:col-span-3 space-y-5"
        >
          {aboutText.map((para, i) => (
            <p key={i} className="text-foreground/80 text-lg leading-relaxed">
              {para}
            </p>
          ))}

          <div className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mt-4">
            <MapPin className="w-4 h-4 text-primary" />
            <span className="text-sm">{personalInfo.location}</span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="lg:col-span-2 space-y-4"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              whileHover={{ y: -4 }}
              className="glass-card p-6 group"
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="text-4xl font-bold text-gradient">{stat.value}</div>
                  <div className="text-sm text-muted-foreground mt-1">{stat.label}</div>
                </div>
                <Sparkles className="w-6 h-6 text-primary/50 group-hover:text-primary transition-colors" />
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  </section>
);
