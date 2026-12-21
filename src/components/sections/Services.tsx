import { services } from "@/lib/data";
import { Reveal } from "@/components/Reveal";

export function Services() {
  return (
    <section id="services" className="wrap pb-10 pt-24 sm:pt-28">
      <Reveal>
        <h2 className="display text-[clamp(44px,6vw,84px)] font-extrabold leading-none">
          What I can build
          <br />
          for you
        </h2>
        <p className="mt-5 max-w-[560px] text-[18px] leading-relaxed text-[var(--text-secondary)]">
          For startups and small businesses that need one developer who can own the whole thing, from database to deploy.
        </p>
      </Reveal>

      <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={i * 0.08}>
            <article className="group flex h-full flex-col rounded-[20px] border border-[var(--border)] bg-[var(--surface-1)] p-8 transition-[transform,border-color] duration-300 hover:-translate-y-1.5 hover:border-[var(--accent)] motion-reduce:hover:translate-y-0">
              <span className="font-mono text-sm text-[var(--accent)]">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="display mt-10 text-[28px] font-bold leading-tight tracking-[-0.02em]">{s.title}</h3>
              <p className="mt-3 flex-1 text-[16px] leading-relaxed text-[var(--text-secondary)]">{s.description}</p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {s.points.map((p) => (
                  <li key={p} className="rounded-full border border-[var(--border-hover)] px-3 py-1 font-mono text-[12px] text-[var(--text-secondary)]">
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
