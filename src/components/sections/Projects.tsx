import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Activity,
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Expand,
  Github,
  Globe,
  TrendingUp,
  X,
} from "lucide-react";
import { projects, type ProjectGalleryItem, type ProjectItem } from "@/lib/data";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { SectionHeading } from "./SectionHeading";
import { cn } from "@/lib/utils";

const CORE_TECH = new Set([
  "React",
  "Next.js",
  "TypeScript",
  "NestJS",
  "PostgreSQL",
  "Neo4j",
]);

const fallbackVisualConfig: Record<
  NonNullable<ProjectItem["iconName"]>,
  { icon: React.ElementType; label: string }
> = {
  activity: { icon: Activity, label: "PWA · Android TWA · Zoom Wellness" },
  ops: { icon: ClipboardList, label: "Operations & Dispatch Control" },
  book: { icon: BookOpen, label: "Modular Vedic Learning UI" },
};

interface LightboxState {
  title: string;
  items: ProjectGalleryItem[];
  index: number;
}

function ProjectMedia({
  project,
  featured,
  onOpenLightbox,
}: {
  project: ProjectItem;
  featured?: boolean;
  onOpenLightbox: (
    items: ProjectGalleryItem[],
    index: number,
    title: string,
    triggerEl: HTMLElement | null
  ) => void;
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const gallery: ProjectGalleryItem[] | null =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : project.image
        ? [
            {
              src: project.image,
              label: project.title,
              width: project.imageWidth ?? 1440,
              height: project.imageHeight ?? 900,
            },
          ]
        : null;

  const visual = fallbackVisualConfig[project.iconName ?? "book"];
  const FallbackIcon = visual.icon;

  if (!gallery) {
    return (
      <div className="p-4 pb-0">
        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[16px] border border-[var(--border)] bg-[var(--bg)] flex items-center justify-center">
          <div className="flex flex-col items-center gap-3 text-center px-6">
            <div className="flex h-12 w-12 items-center justify-center rounded-[12px] border border-[var(--border)] bg-[var(--surface-1)] text-[var(--text-secondary)]">
              <FallbackIcon className="h-6 w-6" />
            </div>
            <span className="font-mono text-xs text-[var(--text-muted)]">
              {visual.label}
            </span>
          </div>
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
    <div className="p-4 pb-0">
      <div className="relative overflow-hidden rounded-[16px] border border-[var(--border)] bg-[var(--bg)]">
        <button
          ref={triggerRef}
          type="button"
          onClick={() =>
            onOpenLightbox(gallery, activeIndex, project.title, triggerRef.current)
          }
          aria-label={`Open ${project.title} screenshot gallery (${activeItem.label})`}
          className={cn(
            "relative block w-full overflow-hidden cursor-zoom-in text-left",
            featured ? "aspect-[16/10] lg:aspect-[21/9]" : "aspect-[16/10]"
          )}
        >
          <img
            key={activeItem.src}
            src={activeItem.src}
            alt={`${project.title} — ${activeItem.label} interface screenshot`}
            width={activeItem.width}
            height={activeItem.height}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.015]"
          />
        </button>

        {/* Category + Live Badges */}
        <div className="pointer-events-none absolute top-3 left-3 z-10 flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-[var(--border)] bg-[var(--surface-1)]/90 backdrop-blur-md px-3 py-1 font-mono text-xs text-[var(--text-primary)]">
            {project.category}
          </span>
          {project.isLive && (
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-1)]/90 backdrop-blur-md px-2.5 py-1 font-mono text-xs font-medium text-[var(--success)]">
              <span className="h-1.5 w-1.5 rounded-full bg-[var(--success)]" />
              Live
            </span>
          )}
        </div>

        {/* Expand Hint */}
        <div className="pointer-events-none absolute top-3 right-3 z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--surface-1)]/90 backdrop-blur-md px-2.5 py-1 font-mono text-xs text-[var(--text-primary)]">
            <Expand className="h-3 w-3" />
            Inspect
          </span>
        </div>

        {/* Carousel Prev / Next */}
        {hasMultiple && (
          <>
            <button
              type="button"
              onClick={prev}
              aria-label={`Previous ${project.title} screenshot`}
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-1)]/90 text-[var(--text-primary)] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 hover:border-[var(--accent)] transition-all duration-200"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={`Next ${project.title} screenshot`}
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-1)]/90 text-[var(--text-primary)] opacity-90 sm:opacity-0 sm:group-hover:opacity-100 hover:border-[var(--accent)] transition-all duration-200"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <div className="pointer-events-none absolute bottom-3 right-3 z-10">
              <span className="rounded-full border border-[var(--border)] bg-[var(--surface-1)]/90 backdrop-blur-md px-2.5 py-0.5 font-mono text-xs text-[var(--text-primary)]">
                {activeIndex + 1} / {gallery.length} · {activeItem.label}
              </span>
            </div>
          </>
        )}
      </div>

      {/* Interactive View Switcher Strip */}
      {hasMultiple && (
        <div
          role="tablist"
          aria-label={`${project.title} screens`}
          className="flex items-center gap-1.5 overflow-x-auto pt-3"
        >
          {gallery.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              role="tab"
              aria-selected={idx === activeIndex}
              onClick={() => setActiveIndex(idx)}
              className={cn(
                "shrink-0 rounded-full px-3 py-1 font-mono text-xs transition-colors duration-200 border",
                idx === activeIndex
                  ? "border-[var(--accent)] bg-[var(--accent-tint)] text-[var(--accent)]"
                  : "border-[var(--border)] bg-[var(--surface-2)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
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
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    closeButtonRef.current?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightbox(null);
      } else if (e.key === "ArrowLeft") {
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index - 1 + prev.items.length) % prev.items.length,
              }
            : null
        );
      } else if (e.key === "ArrowRight") {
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

  const closeLightbox = () => {
    setLightbox(null);
    lastTriggerRef.current?.focus();
  };

  return (
    <section id="projects" className="ds-section border-t border-[var(--border)]">
      <div className="ds-container">
        <SectionHeading
          eyebrow="Featured Work"
          title="Production systems & full-stack builds"
          description="Selected platforms across HealthTech TWA/PWA, operations dispatch, retail POS, cooperative fintech, enterprise HRMS, and EdTech CMS."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 auto-rows-fr">
          {projects.map((project, index) => {
            const isFeatured = project.featured === true;
            const colSpan = isFeatured ? "lg:col-span-12" : "lg:col-span-6";

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: Math.min(index * 0.06, 0.3),
                  ease: "easeOut",
                }}
                className={cn("col-span-1 h-full", colSpan)}
              >
                <SpotlightCard
                  featured={isFeatured}
                  enableTilt
                  className="h-full flex flex-col"
                >
                  <div className="flex flex-col h-full">
                    <ProjectMedia
                      project={project}
                      featured={isFeatured}
                      onOpenLightbox={(items, idx, title, triggerEl) => {
                        lastTriggerRef.current = triggerEl;
                        setLightbox({ items, index: idx, title });
                      }}
                    />

                    {/* Card Body */}
                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <h3 className="text-xl font-bold text-[var(--text-primary)]">
                              {project.title}
                            </h3>
                            <p className="font-mono text-xs text-[var(--text-muted)] mt-1">
                              {project.subtitle}
                            </p>
                          </div>

                          <div className="flex items-center gap-2 shrink-0">
                            {project.liveUrl && (
                              <a
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`Open ${project.title} live application`}
                                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--border)] bg-transparent px-3 font-mono text-xs font-medium text-[var(--accent)] hover:border-[var(--accent)] transition-colors duration-200"
                              >
                                <Globe className="h-3.5 w-3.5" />
                                Live Demo
                              </a>
                            )}
                            {project.repoUrl && (
                              <a
                                href={project.repoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`View ${project.title} source on GitHub`}
                                className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--border)] bg-transparent px-3 font-mono text-xs text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)] transition-colors duration-200"
                              >
                                <Github className="h-3.5 w-3.5" />
                                GitHub
                              </a>
                            )}
                          </div>
                        </div>

                        {/* Problem -> Role */}
                        <div className="mt-4 space-y-2 text-sm leading-[1.65]">
                          <p className="text-[var(--text-secondary)]">
                            <span className="font-mono text-xs text-[var(--text-muted)] mr-2">
                              Problem:
                            </span>
                            {project.problem}
                          </p>
                          <p className="text-[var(--text-secondary)]">
                            <span className="font-mono text-xs text-[var(--text-muted)] mr-2">
                              My Role:
                            </span>
                            {project.role}
                          </p>
                        </div>

                        {/* Key Features (3 bullets) */}
                        <ul className="mt-4 space-y-1.5">
                          {project.highlights.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-sm text-[var(--text-secondary)]"
                            >
                              <Check className="h-3.5 w-3.5 mt-1 shrink-0 text-[var(--text-muted)]" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Result / Metric */}
                        <div className="mt-4 flex items-start gap-2 rounded-[12px] border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 text-xs text-[var(--text-secondary)]">
                          <TrendingUp className="h-3.5 w-3.5 mt-0.5 shrink-0 text-[var(--text-muted)]" />
                          <span>
                            <strong className="font-mono text-xs text-[var(--text-primary)] mr-1.5">
                              Result:
                            </strong>
                            {project.result}
                          </span>
                        </div>
                      </div>

                      {/* Tech Stack */}
                      <div className="mt-5 pt-4 border-t border-[var(--border)] flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className={
                              CORE_TECH.has(tech) ? "ds-pill-core" : "ds-pill"
                            }
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </SpotlightCard>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Accessible Lightbox Modal */}
      <AnimatePresence>
        {lightbox && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`${lightbox.title} screenshot gallery`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-md p-4 sm:p-8"
          >
            <motion.div
              initial={{ scale: 0.96, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.96, opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl rounded-[20px] border border-[var(--border)] bg-[var(--surface-1)] overflow-hidden shadow-2xl"
            >
              <div className="flex items-center justify-between px-5 py-3.5 border-b border-[var(--border)]">
                <div className="flex items-center gap-3">
                  <span className="text-sm font-semibold text-[var(--text-primary)]">
                    {lightbox.title}
                  </span>
                  <span className="font-mono text-xs text-[var(--accent)]">
                    {lightbox.items[lightbox.index].label} ({lightbox.index + 1}/
                    {lightbox.items.length})
                  </span>
                </div>
                <button
                  ref={closeButtonRef}
                  type="button"
                  onClick={closeLightbox}
                  aria-label="Close screenshot preview"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--text-primary)]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="relative bg-[var(--bg)]">
                <img
                  src={lightbox.items[lightbox.index].src}
                  alt={`${lightbox.title} — ${lightbox.items[lightbox.index].label}`}
                  width={lightbox.items[lightbox.index].width}
                  height={lightbox.items[lightbox.index].height}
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
                      className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-1)]/90 text-[var(--text-primary)] hover:border-[var(--accent)]"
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
                      className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-1)]/90 text-[var(--text-primary)] hover:border-[var(--accent)]"
                    >
                      <ChevronRight className="h-5 w-5" />
                    </button>
                  </>
                )}
              </div>

              {lightbox.items.length > 1 && (
                <div className="flex items-center gap-1.5 overflow-x-auto px-5 py-3 border-t border-[var(--border)] bg-[var(--surface-2)]">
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
                        "shrink-0 rounded-full px-3 py-1 font-mono text-xs transition-colors duration-200 border",
                        idx === lightbox.index
                          ? "border-[var(--accent)] bg-[var(--accent-tint)] text-[var(--accent)]"
                          : "border-[var(--border)] bg-[var(--surface-1)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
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
