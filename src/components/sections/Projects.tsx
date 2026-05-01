import { motion, AnimatePresence } from "framer-motion";
import { ExternalLink, ArrowUpRight, Layout, Server, Sparkles } from "lucide-react";
import { useState } from "react";
import { projects, type ProjectCategory } from "@/lib/data";
import { SectionHeading } from "./SectionHeading";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";

type TabValue = ProjectCategory;

const TABS: { value: TabValue; label: string; icon: typeof Layout }[] = [
  { value: "frontend", label: "Frontend", icon: Layout },
  { value: "backend", label: "Backend", icon: Server },
  { value: "mini", label: "Mini Projects", icon: Sparkles },
];

export const Projects = () => {
  const [active, setActive] = useState<TabValue>("frontend");

  return (
    <section id="projects" className="section-padding relative">
      <div className="container max-w-6xl">
        <SectionHeading
          eyebrow="04 / Projects"
          title="Featured Projects"
          description="Production systems I've shipped and continue to support."
        />

        <Tabs
          value={active}
          onValueChange={(v) => setActive(v as TabValue)}
          className="w-full"
        >
          <TabsList className="mb-10 mx-auto flex w-full max-w-xl bg-white/5 border border-white/10 backdrop-blur-md p-1 h-auto rounded-xl">
            {TABS.map(({ value, label, icon: Icon }) => (
              <TabsTrigger
                key={value}
                value={value}
                className="flex-1 gap-2 py-2.5 rounded-lg data-[state=active]:bg-gradient-primary data-[state=active]:text-primary-foreground data-[state=active]:shadow-glow transition-all"
              >
                <Icon className="w-4 h-4" />
                <span className="text-sm font-medium">{label}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {TABS.map(({ value }) => {
            const filtered = projects.filter((p) => p.category === value);
            return (
              <TabsContent key={value} value={value} className="mt-0">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={value}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -16 }}
                    transition={{ duration: 0.25 }}
                    className="grid md:grid-cols-2 gap-6 lg:gap-8"
                  >
                    {filtered.length === 0 && (
                      <p className="text-muted-foreground col-span-full text-center py-12">
                        No projects in this category yet.
                      </p>
                    )}
                    {filtered.map((p, i) => (
                      <motion.a
                        key={p.title}
                        href={p.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.4, delay: i * 0.05 }}
                        whileHover={{ y: -6 }}
                        className="group relative glass-card p-7 md:p-8 overflow-hidden hover:border-primary/40 transition-all duration-500"
                      >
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
                            Visit Project
                          </div>
                        </div>
                      </motion.a>
                    ))}
                  </motion.div>
                </AnimatePresence>
              </TabsContent>
            );
          })}
        </Tabs>
      </div>
    </section>
  );
};
