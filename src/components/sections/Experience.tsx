import { certifications, educationList, experiences } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

const shortDuration = (d: string) => d.replace("Present", "Now");

export function Experience() {
  return (
    <section id="experience" className="wrap pb-10 pt-24 sm:pt-28">
      <Reveal>
        <h2 className="display mb-10 text-[clamp(44px,6vw,84px)] font-extrabold leading-none">Experience</h2>
      </Reveal>

      <ol className="border-t border-[var(--border)]">
        {experiences.map((e, i) => (
          <li key={e.company} className="border-b border-[var(--border)]">
            <Reveal className="flex flex-wrap gap-x-8 gap-y-2 py-8">
              <span className={`flex-[0_0_220px] pt-2.5 font-mono text-sm ${i === 0 ? "text-[var(--accent)]" : "text-[var(--text-secondary)]"}`}>
                {shortDuration(e.duration)}
              </span>
              <div className="min-w-0 flex-[1_1_480px]">
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                  <h3 className="display text-[clamp(24px,2.4vw,30px)] font-bold tracking-[-0.02em]">{e.role}</h3>
                  <span className="text-[16px] text-[var(--text-secondary)]">
                    {e.company} · {e.location}
                  </span>
                </div>
                <ul className="mt-4 max-w-[760px] space-y-2">
                  {e.bullets.map((b) => (
                    <li key={b} className="flex gap-3 text-[16px] leading-relaxed text-[var(--text-secondary)]">
                      <span className="mt-[11px] h-1 w-3 shrink-0 bg-[var(--border-hover)]" aria-hidden="true" />
                      {b}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </li>
        ))}
      </ol>

      <div id="education" className="mt-20 grid gap-14 lg:grid-cols-2">
        <Reveal>
          <h3 className="eyebrow mb-5">Education</h3>
          <ul className="border-t border-[var(--border)]">
            {educationList.map((ed) => (
              <li key={ed.degree} className="border-b border-[var(--border)] py-5">
                <p className="display text-[22px] font-bold tracking-[-0.015em]">{ed.degree}</p>
                <p className="mt-1 text-[15px] text-[var(--text-secondary)]">
                  {ed.institution} · {ed.meta}
                </p>
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <h3 className="eyebrow mb-5">Certifications &amp; simulations</h3>
          <ul className="grid gap-3 sm:grid-cols-2">
            {certifications.map((c) => (
              <li key={c.title} className="rounded-2xl border border-[var(--border)] p-5">
                <p className="text-[15px] font-medium leading-snug">{c.title}</p>
                <p className="mt-2 font-mono text-[12px] text-[var(--text-secondary)]">{c.issuer}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
