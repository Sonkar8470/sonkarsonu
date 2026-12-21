import { useEffect, useState } from "react";
import { personalInfo } from "@/lib/data";

function useIstClock() {
  const [time, setTime] = useState("--:--:--");
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: false,
    });
    const tick = () => setTime(fmt.format(new Date()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, []);
  return time;
}

const lines = [
  <>I build software</>,
  <>
    businesses <span className="text-[var(--accent)]">actually</span>
  </>,
  <>run on.</>,
];

const stats = [
  { value: "3", label: "systems live in production" },
  { value: "6", label: "products built end to end" },
  { value: "1+ yr", label: "shipping production code" },
  { value: "9.58", label: "CGPA, B.Sc. IT" },
];

export function Hero() {
  const time = useIstClock();

  return (
    <section id="top" className="relative">
      <div className="wrap relative pb-14 pt-14 sm:pt-20 lg:pt-28">
        <p className="anim-fade eyebrow mb-7 flex items-center gap-2.5" style={{ animationDelay: "0.1s" }}>
          <span className="anim-ping inline-block h-2.5 w-2.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
          {personalInfo.availability}
        </p>

        <h1 className="display max-w-[1180px] text-[clamp(52px,9.4vw,148px)] font-extrabold leading-[0.92] tracking-[-0.045em]">
          {lines.map((line, i) => (
            <span key={i} className="block overflow-hidden pb-1.5">
              <span className="anim-rise block" style={{ animationDelay: `${0.15 + i * 0.13}s` }}>
                {line}
              </span>
            </span>
          ))}
        </h1>

        {/* Rotating badge */}
        <a
          href="#contact"
          aria-label="Get in touch"
          className="absolute right-5 top-16 hidden h-[clamp(110px,13vw,170px)] w-[clamp(110px,13vw,170px)] sm:right-8 sm:block lg:right-12 lg:top-28"
        >
          <svg viewBox="0 0 200 200" className="anim-spin h-full w-full" aria-hidden="true">
            <defs>
              <path id="badge-circle" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" />
            </defs>
            <text className="font-mono" fontSize="15" letterSpacing="4" fill="var(--text-secondary)">
              <textPath href="#badge-circle">FULL STACK · MUMBAI · SHIPPING SINCE 2025 · </textPath>
            </text>
          </svg>
          <span className="absolute inset-0 m-auto flex h-[34%] w-[34%] items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)] transition-transform duration-300 hover:scale-110">
            <svg viewBox="0 0 24 24" className="h-1/2 w-1/2" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
              <path d="M7 17 17 7M9 7h8v8" />
            </svg>
          </span>
        </a>

        <div className="anim-fade mt-14 flex flex-wrap items-end justify-between gap-8" style={{ animationDelay: "0.6s" }}>
          <p className="max-w-[540px] text-[clamp(17px,1.5vw,20px)] leading-relaxed text-[var(--text-secondary)]">
            I'm <span className="text-[var(--text-primary)]">{personalInfo.name}</span>, a full stack developer.{" "}
            {personalInfo.subheadline}
          </p>
          <div className="font-mono text-sm leading-relaxed text-[var(--text-secondary)] sm:text-right">
            <div>{personalInfo.location}</div>
            <div className="text-[22px] text-[var(--text-primary)] tabular-nums">
              <time aria-label={`Local time ${time} IST`}>{time}</time>{" "}
              <span className="text-sm text-[var(--text-secondary)]">IST</span>
            </div>
          </div>
        </div>
      </div>

      <div className="wrap">
        <dl className="grid grid-cols-2 border-y border-[var(--border)] lg:grid-cols-4">
          {stats.map((s, i) => (
            <div
              key={s.label}
              className={`py-7 ${i % 2 === 1 ? "border-l border-[var(--border)] pl-6" : "pr-6"} ${
                i >= 2 ? "border-t border-[var(--border)] lg:border-t-0" : ""
              } ${i === 2 ? "lg:border-l lg:pl-6" : ""}`}
            >
              <dt className="sr-only">{s.label}</dt>
              <dd className="display text-[clamp(40px,4.5vw,56px)] font-bold leading-none tracking-[-0.03em]">{s.value}</dd>
              <dd className="mt-2 text-[15px] text-[var(--text-secondary)]">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
