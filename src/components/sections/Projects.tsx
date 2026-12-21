import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { practiceProjects, projects } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

const pad = (n: number) => String(n).padStart(2, "0");

const sections = [
  { id: "fullstack", label: "Full Stack", intro: "Products built from database to interface." },
  { id: "frontend", label: "Frontend", intro: "Interfaces, dashboards and admin panels." },
  { id: "automation", label: "Automation", intro: "AI workflows that take over repetitive work." },
  { id: "practice", label: "Practice", intro: "Smaller projects I made while learning." },
] as const;

type SectionId = (typeof sections)[number]["id"];

const projectsIn = (id: SectionId) => projects.filter((p) => p.group === id);
const countIn = (id: SectionId) => (id === "practice" ? practiceProjects.length : projectsIn(id).length);

/** Arrow, Home and End key support for a row or column of tabs. */
const nextTab = (key: string, i: number, count: number) => {
  if (key === "ArrowDown" || key === "ArrowRight") return (i + 1) % count;
  if (key === "ArrowUp" || key === "ArrowLeft") return (i - 1 + count) % count;
  if (key === "Home") return 0;
  if (key === "End") return count - 1;
  return null;
};

export function Projects() {
  const [section, setSection] = useState<SectionId>("fullstack");
  // Demo videos autoplay (muted) unless the visitor prefers reduced motion.
  const [autoPlayVideo, setAutoPlayVideo] = useState(false);
  useEffect(() => {
    setAutoPlayVideo(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);
  const [sel, setSel] = useState(0);
  const sectionRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const list = projectsIn(section);
  const cur = list[sel];
  const intro = sections.find((s) => s.id === section)?.intro;

  const pickSection = (id: SectionId) => {
    setSection(id);
    setSel(0);
  };

  const onSectionKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const next = nextTab(e.key, i, sections.length);
    if (next === null) return;
    e.preventDefault();
    pickSection(sections[next].id);
    sectionRefs.current[next]?.focus();
  };

  const onProjectKey = (e: KeyboardEvent<HTMLButtonElement>, i: number) => {
    const next = nextTab(e.key, i, list.length);
    if (next === null) return;
    e.preventDefault();
    setSel(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="work" className="wrap pb-10 pt-14 sm:pt-28">
      <Reveal className="mb-6 lg:mb-8">
        <h2 className="display text-[clamp(44px,6vw,84px)] font-extrabold leading-none">Selected work</h2>
      </Reveal>

      {/* Section tabs */}
      <div
        role="tablist"
        aria-label="Project sections"
        className="flex rounded-full border min-[380px]:gap-1 border-[var(--border)] bg-[var(--surface-1)] p-1 sm:inline-flex"
      >
        {sections.map((s, i) => {
          const active = s.id === section;
          return (
            <button
              key={s.id}
              type="button"
              ref={(el) => (sectionRefs.current[i] = el)}
              role="tab"
              id={`section-tab-${s.id}`}
              aria-selected={active}
              aria-controls="section-panel"
              tabIndex={active ? 0 : -1}
              onClick={() => pickSection(s.id)}
              onKeyDown={(e) => onSectionKey(e, i)}
              className={`min-h-11 flex-auto whitespace-nowrap rounded-full px-0.5 text-[13px] font-medium transition-colors min-[380px]:px-2 min-[380px]:text-[14px] sm:px-6 sm:text-[15px] ${
                active
                  ? "bg-[var(--accent)] text-[var(--accent-ink)]"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {s.label} <span className="hidden font-mono text-[13px] sm:inline">{countIn(s.id)}</span>
            </button>
          );
        })}
      </div>

      <div id="section-panel" role="tabpanel" aria-labelledby={`section-tab-${section}`}>
        <p className="mb-5 mt-4 text-[15px] text-[var(--text-secondary)] lg:mb-8">{intro}</p>

        {cur ? (
          <div className="lg:grid lg:grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] lg:items-start lg:gap-10">
            {/* Projects in this section: compact buttons on small screens, a list on large ones */}
            <div
              role="tablist"
              aria-label="Projects"
              className="mb-5 flex flex-wrap gap-2 lg:mb-0 lg:block lg:border-t lg:border-[var(--border)]"
            >
              {list.map((p, i) => {
                const active = i === sel;
                return (
                  <button
                    key={p.id}
                    type="button"
                    ref={(el) => (tabRefs.current[i] = el)}
                    role="tab"
                    id={`tab-${p.id}`}
                    aria-selected={active}
                    aria-controls="project-panel"
                    tabIndex={active ? 0 : -1}
                    onClick={() => setSel(i)}
                    onKeyDown={(e) => onProjectKey(e, i)}
                    className={`group flex min-h-11 items-center rounded-full border px-3.5 text-left transition-[background-color,border-color,padding] duration-300 lg:w-full lg:gap-5 lg:px-4 lg:rounded-none lg:border-0 lg:border-b lg:border-[var(--border)] lg:py-6 lg:hover:bg-[var(--surface-2)] lg:hover:pl-7 ${
                      active ? "border-[var(--accent)] bg-[var(--surface-2)]" : "border-[var(--border-hover)]"
                    }`}
                  >
                    <span className={`hidden w-7 font-mono lg:inline text-sm ${active ? "text-[var(--accent)]" : "text-[var(--text-muted)]"}`}>
                      {pad(i + 1)}
                    </span>
                    <span
                      className={`text-[14px] font-medium lg:flex-1 lg:font-[family-name:"Bricolage_Grotesque_Variable"] lg:text-[clamp(24px,2.4vw,34px)] lg:font-bold lg:leading-tight lg:tracking-[-0.02em] ${
                        active ? "text-[var(--text-primary)]" : "text-[var(--text-secondary)] group-hover:text-[var(--text-primary)]"
                      }`}
                    >
                      {p.title}
                    </span>
                    <span className="hidden font-mono text-[13px] text-[var(--text-secondary)] lg:inline">{p.category}</span>
                    <span
                      aria-hidden="true"
                      className={`hidden w-6 text-[22px] lg:inline text-[var(--accent)] transition-all duration-300 ${
                        active ? "translate-x-0 opacity-100" : "-translate-x-2 opacity-0"
                      }`}
                    >
                      →
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Detail panel */}
            <div
              id="project-panel"
              role="tabpanel"
              aria-labelledby={`tab-${cur.id}`}
              className="min-w-0 overflow-hidden rounded-[20px] border border-[var(--border)] bg-[var(--surface-1)] lg:sticky lg:top-24"
            >
              <motion.div
                key={cur.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: "easeOut" }}
              >
                {cur.video ? (
                  <div className="border-b border-[var(--border)] bg-black">
                    <video
                      key={cur.video}
                      src={cur.video}
                      poster={cur.image}
                      width={cur.imageWidth}
                      height={cur.imageHeight}
                      aria-label={`${cur.title} demo video, with on-screen captions`}
                      className="block h-auto w-full"
                      autoPlay={autoPlayVideo}
                      muted
                      loop
                      playsInline
                      controls
                      preload="metadata"
                    />
                  </div>
                ) : cur.image && (
                  <div className="aspect-[16/9] overflow-hidden border-b border-[var(--border)] bg-[var(--surface-2)]">
                    <img
                      src={cur.image}
                      alt={`${cur.title} screenshot`}
                      width={cur.imageWidth}
                      height={cur.imageHeight}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover object-top transition-transform duration-700 hover:scale-[1.03]"
                    />
                  </div>
                )}

                <div className="p-6 sm:p-9">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-[13px] text-[var(--text-secondary)]">
                      {pad(sel + 1)} / {pad(list.length)} · {cur.category}
                    </span>
                    {cur.isLive && (
                      <span className="inline-flex items-center gap-2 rounded-full bg-[var(--live)] px-3 py-1.5 font-mono text-[13px] text-[var(--accent-ink)]">
                        <span className="anim-ping-live inline-block h-[7px] w-[7px] rounded-full bg-[var(--live-dot)]" aria-hidden="true" />
                        Live
                      </span>
                    )}
                  </div>

                  <h3 className="display mt-6 text-[clamp(34px,3.6vw,52px)] font-extrabold leading-none tracking-[-0.035em]">
                    {cur.title}
                  </h3>
                  <p className="mt-2 text-[15px] text-[var(--text-secondary)]">{cur.subtitle}</p>

                  <p className="mt-5 text-[17px] leading-relaxed text-[#cfcbc2]">{cur.problem}</p>

                  <h4 className="eyebrow mt-7 mb-2">My role</h4>
                  <p className="text-[16px] leading-relaxed text-[#cfcbc2]">{cur.role}</p>

                  <ul className="mt-5 space-y-2">
                    {cur.highlights.map((h) => (
                      <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-[var(--text-secondary)]">
                        <span className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                        {h}
                      </li>
                    ))}
                  </ul>

                  <h4 className="eyebrow mt-7 mb-3">Built with</h4>
                  <ul className="flex flex-wrap gap-2">
                    {cur.stack.map((s) => (
                      <li key={s} className="rounded-full border border-[var(--border-hover)] px-3.5 py-1.5 text-sm">
                        {s}
                      </li>
                    ))}
                  </ul>

                  {(cur.liveUrl || cur.repoUrl) && (
                    <div className="mt-8 flex flex-wrap gap-3">
                      {cur.liveUrl && (
                        <a href={cur.liveUrl} target="_blank" rel="noopener noreferrer" className="pill-accent">
                          View live <ArrowUpRight size={16} aria-hidden="true" />
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      )}
                      {cur.repoUrl && (
                        <a href={cur.repoUrl} target="_blank" rel="noopener noreferrer" className="pill">
                          <Github size={16} aria-hidden="true" /> GitHub
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </motion.div>
            </div>
          </div>
        ) : (
          <ul className="border-t border-[var(--border)]">
            {practiceProjects.map((p) => (
              <li
                key={p.title}
                className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-b border-[var(--border)] py-5"
              >
                <div className="min-w-0 flex-[1_1_320px]">
                  <h3 className="text-[18px] font-semibold">{p.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-[var(--text-secondary)]">{p.description}</p>
                </div>
                <span className="font-mono text-[13px] text-[var(--text-secondary)] sm:w-[190px]">{p.stack}</span>
                <div className="flex gap-5 text-[15px] sm:w-[150px] sm:justify-end">
                  {p.liveUrl && (
                    <a href={p.liveUrl} target="_blank" rel="noopener noreferrer" className="u-link hover:text-[var(--accent)]">
                      Live<span className="sr-only"> demo of {p.title} (opens in a new tab)</span>
                    </a>
                  )}
                  <a href={p.repoUrl} target="_blank" rel="noopener noreferrer" className="u-link hover:text-[var(--accent)]">
                    GitHub<span className="sr-only"> repository for {p.title} (opens in a new tab)</span>
                  </a>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
