import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { GraduationCap, MapPin, Terminal } from "lucide-react";
import { bioHighlights, personalInfo, type BioStatItem } from "@/lib/data";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { SectionHeading } from "./SectionHeading";

function CountUpValue({ item }: { item: BioStatItem }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const [displayValue, setDisplayValue] = useState(item.value);

  useEffect(() => {
    if (!inView || item.numericTarget === undefined) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      setDisplayValue(item.value);
      return;
    }

    const target = item.numericTarget;
    const decimals = item.decimals ?? 0;
    const suffix = item.suffix ?? "";
    const duration = 900;
    const start = performance.now();
    let frameId = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;
      setDisplayValue(`${current.toFixed(decimals)}${suffix}`);
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(item.value);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, item]);

  return <span ref={ref}>{displayValue}</span>;
}

export function About() {
  return (
    <section id="about" className="ds-section">
      <div className="ds-container">
        <SectionHeading
          eyebrow="About & Core Stack"
          title="Engineering reliable systems with clean architecture"
          description="Focused on full-stack TypeScript products, graph & relational data modeling, and scalable backend workflows."
        />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch"
        >
          {/* Main Bio Card */}
          <SpotlightCard className="lg:col-span-8 h-full p-6 sm:p-8">
            <div className="flex flex-col justify-between h-full gap-6">
              <div className="space-y-4">
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-2)] px-3 py-1">
                  <Terminal className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                  <span className="font-mono text-xs text-[var(--text-secondary)]">
                    profile.summary
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-semibold text-[var(--text-primary)]">
                  Junior Full Stack Developer crafting HealthTech, Fintech &amp; HRMS platforms.
                </h3>

                <p className="text-base text-[var(--text-secondary)] leading-[1.65]">
                  Currently working at CTL Lab in Airoli, Navi Mumbai, building
                  Nurturist — a patient-facing TWA &amp; PWA for doorstep blood
                  sample collection, Zoom-powered Dietician &amp; Yoga sessions,
                  and its internal OPS portal. Previously shipped production HRMS
                  automation, cooperative fintech hubs, and retail POS systems
                  with React, TypeScript, Node.js, and NestJS.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-4 border-t border-[var(--border)] text-sm text-[var(--text-secondary)]">
                <span className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[var(--text-muted)] shrink-0" />
                  {personalInfo.location}
                </span>
                <span className="inline-flex items-center gap-2">
                  <GraduationCap className="h-4 w-4 text-[var(--text-muted)] shrink-0" />
                  {personalInfo.educationHighlight}
                </span>
              </div>
            </div>
          </SpotlightCard>

          {/* Compact Metrics Bento Card */}
          <SpotlightCard className="lg:col-span-4 h-full p-6 sm:p-8">
            <div className="flex flex-col justify-between h-full gap-5">
              <div>
                <span className="ds-eyebrow">Snapshot</span>
                <h3 className="mt-1.5 text-lg font-semibold text-[var(--text-primary)]">
                  Production &amp; Academic Track
                </h3>
              </div>

              <div className="space-y-2.5">
                {bioHighlights.map((item) => (
                  <div
                    key={item.label}
                    className="flex items-center justify-between rounded-[12px] border border-[var(--border)] bg-[var(--surface-2)] px-4 py-3"
                  >
                    <span className="font-mono text-xs text-[var(--text-muted)]">
                      {item.label}
                    </span>
                    <span className="text-sm font-semibold text-[var(--text-primary)] tabular-nums">
                      <CountUpValue item={item} />
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </SpotlightCard>
        </motion.div>
      </div>
    </section>
  );
}
