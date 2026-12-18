import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Menu, Moon, Sun, Terminal, X } from "lucide-react";
import { getEmailAddress, navLinks, personalInfo } from "@/lib/data";
import { cn } from "@/lib/utils";

type ThemeMode = "dark" | "light";

export function Navbar() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [theme, setTheme] = useState<ThemeMode>("dark");

  useEffect(() => {
    const isLight = document.documentElement.classList.contains("light");
    setTheme(isLight ? "light" : "dark");
  }, []);

  const toggleTheme = () => {
    const next: ThemeMode = theme === "dark" ? "light" : "dark";
    setTheme(next);
    const root = document.documentElement;
    root.classList.remove("light", "dark");
    root.classList.add(next);
    try {
      localStorage.setItem("theme", next);
      const meta = document.querySelector('meta[name="theme-color"]');
      if (meta) {
        meta.setAttribute("content", next === "dark" ? "#05070D" : "#F8FAFC");
      }
    } catch {
      // Ignore storage errors
    }
  };

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(100, (scrollTop / docHeight) * 100) : 0;
      setScrollProgress(progress);

      const sectionIds = navLinks.map((l) => l.href.replace("#", ""));
      let current = "";
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 140) {
          current = `#${id}`;
        }
      }
      setActiveSection(current);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) {
      document.body.style.overflow = "";
      return;
    }
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [mobileOpen]);

  return (
    <>
      {/* Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-[60] h-[2px] bg-transparent pointer-events-none"
      >
        <div
          className="h-full bg-[var(--accent)] transition-[width] duration-75"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <header className="fixed top-0 inset-x-0 z-50 flex justify-center px-4 pt-4 sm:pt-5 pointer-events-none">
        <motion.nav
          aria-label="Primary navigation"
          initial={{ y: -16, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="pointer-events-auto ds-navbar flex items-center justify-between gap-4 w-full max-w-[1200px] rounded-full px-4 sm:px-5 py-2.5 shadow-[0_12px_36px_-14px_rgba(0,0,0,0.45)]"
        >
          {/* Brand Logo */}
          <a
            href="#hero"
            className="flex items-center gap-2 text-sm font-semibold tracking-tight text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors duration-200"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--surface-2)] border border-[var(--border)] text-[var(--text-primary)]">
              <Terminal className="h-3.5 w-3.5" />
            </span>
            <span className="font-mono text-xs sm:text-sm tracking-tight">
              {personalInfo.brand}
            </span>
          </a>

          {/* Desktop Navigation with Scroll-Spy */}
          <ul className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.href;
              return (
                <li key={link.href}>
                  <a
                    href={link.href}
                    aria-current={isActive ? "location" : undefined}
                    className={cn(
                      "px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors duration-200",
                      isActive
                        ? "bg-[var(--accent-tint)] text-[var(--accent)]"
                        : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-2)]"
                    )}
                  >
                    {link.label}
                  </a>
                </li>
              );
            })}
          </ul>

          {/* Theme Toggle + Secondary CTA + Mobile Trigger */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} theme`}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-1)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200"
            >
              {theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </button>

            <a
              href="#contact"
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-transparent px-4 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200"
            >
              Let&apos;s Talk
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
              className="md:hidden inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-1)] text-[var(--text-primary)] hover:border-[var(--accent)] transition-colors duration-200"
            >
              <Menu className="h-4 w-4" />
            </button>
          </div>
        </motion.nav>
      </header>

      {/* Mobile Slide-Over Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 md:hidden bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          >
            <motion.aside
              id="mobile-nav-drawer"
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation"
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="absolute right-0 top-0 bottom-0 w-72 bg-[var(--surface-1)] border-l border-[var(--border)] p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-6 border-b border-[var(--border)]">
                  <span className="font-mono text-sm font-semibold text-[var(--text-primary)]">
                    {personalInfo.brand}
                  </span>
                  <button
                    type="button"
                    onClick={() => setMobileOpen(false)}
                    aria-label="Close navigation menu"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <ul className="mt-6 flex flex-col gap-2">
                  {navLinks.map((link) => {
                    const isActive = activeSection === link.href;
                    return (
                      <li key={link.href}>
                        <a
                          href={link.href}
                          onClick={() => setMobileOpen(false)}
                          className={cn(
                            "flex items-center justify-between rounded-full px-4 py-2.5 text-sm font-medium transition-colors duration-200",
                            isActive
                              ? "bg-[var(--accent-tint)] text-[var(--accent)]"
                              : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-[var(--surface-2)]"
                          )}
                        >
                          {link.label}
                          <ArrowUpRight className="h-3.5 w-3.5 text-[var(--text-muted)]" />
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>

              <div className="pt-6 border-t border-[var(--border)] space-y-3">
                <a
                  href="#contact"
                  onClick={() => setMobileOpen(false)}
                  className="ds-btn-primary w-full"
                >
                  Let&apos;s Talk
                  <ArrowUpRight className="h-4 w-4" />
                </a>
                <p className="font-mono text-xs text-center text-[var(--text-muted)]">
                  {getEmailAddress()}
                </p>
              </div>
            </motion.aside>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
