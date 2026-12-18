import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Expand,
  Globe,
  Sparkles,
  X,
} from "lucide-react";
import { projects, type ProjectGalleryItem, type ProjectItem } from "@/lib/data";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { SectionHeading } from "./SectionHeading";
import { cn } from "@/lib/utils";

const fallbackVisualConfig: Record<
  NonNullable<ProjectItem["iconName"]>,
  { icon: React.ElementType; label: string; badgeClass: string }
> = {
  activity: {
    icon: Activity,
    label: "PWA · Android TWA · Zoom Wellness",
    badgeClass:
      "border-cyan-400/30 bg-cyan-500/10 text-cyan-300 shadow-[0_0_30px_-6px_rgba(6,182,212,0.5)]",
  },
  ops: {
    icon: ClipboardList,
    label: "Operations & Dispatch Control",
    badgeClass:
      "border-indigo-400/30 bg-indigo-500/10 text-indigo-300 shadow-[0_0_30px_-6px_rgba(99,102,241,0.5)]",
  },
  book: {
    icon: BookOpen,
    label: "Modular Vedic Learning UI",
    badgeClass:
      "border-indigo-400/30 bg-indigo-500/10 text-indigo-300 shadow-[0_0_30px_-6px_rgba(99,102,241,0.5)]",
  },
};

interface LightboxState {
  title: string;
  items: ProjectGalleryItem[];
  index: number;
}

function ProjectMedia({
  project,
  onOpenLightbox,
}: {
  project: ProjectItem;
  onOpenLightbox: (items: ProjectGalleryItem[], index: number, title: string) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const gallery =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : project.image
        ? [{ src: project.image, label: project.title }]
        : null;

  const visual = fallbackVisualConfig[project.iconName ?? "book"];
  const FallbackIcon = visual.icon;

  if (!gallery) {
    return (
      <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] bg-[#07090F]">
        <div className="relative h-full w-full flex items-center justify-center bg-gradient-to-br from-[#0B1220] via-[#0D111A] to-[#13182E] overflow-hidden">
          <div className="absolute inset-0 subtle-grid opacity-50" />
          <div className="absolute -right-12 -top-12 h-44 w-44 rounded-full bg-indigo-500/20 blur-3xl" />
          <div className="absolute -left-12 -bottom-12 h-44 w-44 rounded-full bg-cyan-500/15 blur-3xl" />
          <div className="relative z-10 flex flex-col items-center gap-3 text-center px-6">
            <div
              className={cn(
                "flex h-14 w-14 items-center justify-center rounded-2xl border",
                visual.badgeClass
              )}
            >
              <FallbackIcon className="h-7 w-7" />
            </div>
            <span className="font-mono text-xs tracking-wider uppercase text-slate-300/90">
              {visual.label}
            </span>
          </div>
        </div>

        <div className="absolute top-3.5 left-3.5 z-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#07090F]/80 backdrop-blur-md px-3 py-1 font-mono text-[11px] text-slate-200">
            <Sparkles className="h-3 w-3 text-cyan-400" />
            {project.category}
          </span>
        </div>
      </div>
    );
  }

  const hasMultiple = gallery.length > 1;
  const activeItem = gallery[activeIndex];

  const prev = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((i) => (i - 1 + gallery.length) % gallery.length);
  };

  const next = (e: React.MouseEvent) => {
    e.stopPropagation();
    setActiveIndex((i) => (i + 1) % gallery.length);
  };

  return (
    <div className="border-b border-white/[0.08] bg-[#07090F]">
      <div
        role="button"
        tabIndex={0}
        onClick={() => onOpenLightbox(gallery, activeIndex, project.title)}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpenLightbox(gallery, activeIndex, project.title);
          }
        }}
        aria-label={`Inspect ${project.title} screenshots`}
        className="relative aspect-[16/9] w-full overflow-hidden cursor-zoom-in focus:outline-none"
      >
        <AnimatePresence mode="wait">
          <motion.img
            key={activeItem.src}
            src={activeItem.src}
            alt={`${project.title} — ${activeItem.label}`}
            initial={{ opacity: 0.45 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0.45 }}
            transition={{ duration: 0.22 }}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </AnimatePresence>

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0D111A]/80 via-transparent to-[#07090F]/20" />

        {/* Category Badge */}
        <div className="absolute top-3.5 left-3.5 z-10">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#07090F]/80 backdrop-blur-md px-3 py-1 font-mono text-[11px] text-slate-200">
            <Sparkles className="h-3 w-3 text-cyan-400" />
            {project.category}
          </span>
        </div>

        {/* Expand Hint */}
        <div className="absolute top-3.5 right-3.5 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] bg-[#07090F]/85 backdrop-blur-md px-2.5 py-1 font-mono text-[11px] text-slate-200">
            <Expand className="h-3 w-3 text-cyan-400" />
            Expand
          </span>
        </div>

        {/* Carousel Prev / Next */}
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label="Previous screenshot"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.14] bg-[#07090F]/85 text-slate-200 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 hover:border-cyan-400/50 hover:text-cyan-300 transition-all"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label="Next screenshot"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/[0.14] bg-[#07090F]/85 text-slate-200 opacity-80 sm:opacity-0 sm:group-hover:opacity-100 hover:border-cyan-400/50 hover:text-cyan-300 transition-all"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <div className="absolute bottom-3 right-3.5 z-10">
              <span className="rounded-md border border-white/[0.12] bg-[#07090F]/85 backdrop-blur-md px-2 py-0.5 font-mono text-[11px] text-slate-200">
                {activeIndex + 1} / {gallery.length} · {activeItem.label}
              </span>
            </div>
          </>
        )}
      </div>

      {/* Interactive View Switcher Strip */}
      {hasMultiple && (
        <div className="flex items-center gap-1.5 overflow-x-auto px-4 py-2.5 bg-[#090D16] border-t border-white/[0.06]">
          {gallery.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "shrink-0 rounded-md px-2.5 py-1 font-mono text-[11px] transition-colors border",
                idx === activeIndex
                  ? "border-cyan-400/40 bg-cyan-500/15 text-cyan-300"
                  : "border-white/[0.06] bg-white/[0.02] text-slate-400 hover:text-slate-200 hover:border-white/[0.14]"
              )}
            >
              {item.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export function Projects() {
  const [lightbox, setLightbox] = useState<LightboxState | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
      if (e.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.items.length) % prev.items.length,
              }
            : null
        );
      }
      if (e.key === "ArrowRight") {
        setLightbox((prev) =>
          prev
            ? { ...prev, index: (prev.index + 1) % prev.items.length }
            : null
        );
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightbox]);

  return (
    <section id="projects" className="py-24 md:py-28 border-t border-white/[0.06]">
      <div className="container max-w-6xl">
        <SectionHeading
          eyebrow="Featured Work"
          title="Production systems & full-stack builds"
          description="Selected platforms across retail POS, cooperative fintech, enterprise HRMS, and modular web architecture."
        />

        {/* Asymmetric 2-column grid (7/5, 5/7, 7/5 rhythm on desktop) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
          {projects.map((project, index) => {
            const isWide = index % 4 === 0 || index % 4 === 3;
            const colSpan = isWide ? "lg:col-span-7" : "lg:col-span-5";
            const spotlight =
              index % 2 === 0
                ? "rgba(6, 182, 212, 0.16)"
                : "rgba(99, 102, 241, 0.18)";

            return (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.45,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn("col-span-1", colSpan)}
              >
                <SpotlightCard
                  spotlightColor={spotlight}
                  className="h-full flex flex-col"
                >
                  <div className="flex flex-col h-full">
                    <ProjectMedia
                      project={project}
                      onOpenLightbox={(items, idx, title) =>
                        setLightbox({ items, index: idx, title })
                      }
                    />

                    {/* Content */}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="text-xl font-bold tracking-tight text-slate-50">
                              {project.title}
                            </h3>
                            <p className="font-mono text-xs text-cyan-400 mt-0.5">
                              {project.subtitle}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Visit ${project.title} live site`}
                                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-cyan-400/30 bg-cyan-500/10 px-2.5 font-mono text-[11px] font-medium text-cyan-300 hover:bg-cyan-500/20 hover:text-cyan-200 transition-colors"
                              >
                                <Globe className="h-3.5 w-3.5" />
                                Live
                              </a>
                            )}
                            {project.repoUrl && (
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`View ${project.title} on GitHub`}
                                className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-slate-400 hover:text-white hover:border-white/[0.2] transition-colors"
                              >
                                <ArrowUpRight className="h-4 w-4" />
                              </a>
                            )}
                          </div>
                        </div>

                        <p className="mt-3 text-sm text-slate-400 leading-relaxed">
                          {project.description}
                        </p>

                        <ul className="mt-4 space-y-1.5">
                          {project.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2 text-xs text-slate-300"
                            >
                              <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-cyan-400/80" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Tech Stack */}
                      <div className="mt-6 pt-4 border-t border-white/[0.07] flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-slate-300"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Lightbox Modal for Inspecting Screenshots */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightbox(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-2xl border border-white/[0.12] bg-[#0D111A] overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-white/[0.08]">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-slate-100">
                    {lightbox.title}
                  </span>
                  <span className="font-mono text-xs text-cyan-400">
                    {lightbox.items[lightbox.index].label} ({lightbox.index + 1}/
                    {lightbox.items.length})
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setLightbox(null)}
                  aria-label="Close preview"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/[0.1] text-slate-300 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative bg-[#07090F]">
                <img
                  src={lightbox.items[lightbox.index].src}
                  alt={`${lightbox.title} — ${lightbox.items[lightbox.index].label}`}
                  className="w-full max-h-[75vh] object-contain"
                />

                {lightbox.items.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox((prev) =>
                          prev
                            ? {
                                ...prev,
                                index:
                                  (prev.index - 1 + prev.items.length) %
                                  prev.items.length,
                              }
                            : null
                        )
                      }
                      aria-label="Previous screenshot"
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.14] bg-[#07090F]/85 text-slate-100 hover:border-cyan-400/50"
                    >
                      <ChevronLeft className="h-5 w-5" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setLightbox((prev) =>
                          prev
                            ? {
                                ...prev,
                                index: (prev.index + 1) % prev.items.length,
                              }
                            : null
                        )
                      }
                      aria-label="Next screenshot"
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.14] bg-[#07090F]/85 text-slate-100 hover:border-cyan-400/50"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {lightbox.items.length > 1 && (
                <div className="flex items-center gap-1.5 overflow-x-auto px-5 py-3 border-t border-white/[0.08] bg-[#090D16]">
                  {lightbox.items.map((item, idx) => (
                    <button
                      key={item.src}
                      type="button"
                      onClick={() =>
                        setLightbox((prev) =>
                          prev ? { ...prev, index: idx } : null
                        )
                      }
                      className={cn(
                        "shrink-0 rounded-md px-3 py-1 font-mono text-xs transition-colors border",
                        idx === lightbox.index
                          ? "border-cyan-400/40 bg-cyan-500/15 text-cyan-300"
                          : "border-white/[0.06] bg-white/[0.02] text-slate-400 hover:text-slate-200"
                      )}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
