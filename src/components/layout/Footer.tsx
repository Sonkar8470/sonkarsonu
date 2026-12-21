import { personalInfo } from "@/lib/data";

export function Footer() {
  return (
    <footer className="wrap pb-10">
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6 font-mono text-[13px] text-[var(--text-secondary)]">
        <span>
          © {new Date().getFullYear()} {personalInfo.name}
        </span>
        <span>Designed &amp; built in Mumbai</span>
        <a href="#top" className="u-link hover:text-[var(--text-primary)]">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
