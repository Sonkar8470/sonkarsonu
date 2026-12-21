import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,border-color] duration-300 ${
        scrolled || open
          ? "border-b border-[var(--border)] bg-[rgba(14,15,12,0.82)] backdrop-blur-md"
          : "border-b border-transparent"
      }`}
    >
      <nav className="wrap flex h-[76px] items-center justify-between gap-6" aria-label="Main">
        <a href="#top" className="display text-[22px] font-extrabold text-[var(--text-primary)]">
          sonu<span className="text-[var(--accent)]">.</span>sonkar
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a href={l.href} className="u-link text-[15px] text-[var(--text-secondary)] hover:text-[var(--text-primary)]">
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a href="#contact" className="pill-solid hidden sm:inline-flex">
            Hire me <span aria-hidden="true">↗</span>
          </a>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-hover)] md:hidden"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
          </button>
        </div>
      </nav>

      {open && (
        <div id="mobile-menu" className="wrap pb-8 md:hidden">
          <ul className="flex flex-col border-t border-[var(--border)]">
            {links.map((l) => (
              <li key={l.href} className="border-b border-[var(--border)]">
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="display flex min-h-[64px] items-center text-[32px] font-bold"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#contact" onClick={() => setOpen(false)} className="pill-solid mt-6 w-full">
            Hire me ↗
          </a>
        </div>
      )}
    </header>
  );
}
