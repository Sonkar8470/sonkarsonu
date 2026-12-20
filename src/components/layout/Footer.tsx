import { ArrowUp, Github, Linkedin, Mail, MessageCircle, Terminal } from "lucide-react";
import {
  getEmailAddress,
  getWhatsAppHref,
  navLinks,
  personalInfo,
} from "@/lib/data";

export function Footer() {
  const emailAddress = getEmailAddress();

  const scrollToTop = () => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    window.scrollTo({
      top: 0,
      behavior: prefersReduced ? "auto" : "smooth",
    });
  };

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)] py-10">
      <div className="ds-container space-y-6">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          {/* Logo & Copyright */}
          <div className="space-y-2">
            <a
              href="#hero"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)] transition-colors duration-200"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--surface-1)] border border-[var(--border)] text-[var(--text-primary)]">
                <Terminal className="h-3.5 w-3.5" />
              </span>
              <span className="font-mono">{personalInfo.brand}</span>
            </a>
            <p className="text-xs text-[var(--text-muted)]">
              &copy; 2026 {personalInfo.name}. Built with React, TypeScript &amp; Tailwind CSS.
            </p>
          </div>

          {/* Nav Links */}
          <nav aria-label="Footer navigation">
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors duration-200"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href={`${import.meta.env.BASE_URL}privacy.html`}
                  className="text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--accent)] transition-colors duration-200"
                >
                  Privacy
                </a>
              </li>
            </ul>
          </nav>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-2">
            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sonu Sonkar on LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-1)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Sonu Sonkar on GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-1)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200"
            >
              <Github className="h-4 w-4" />
            </a>
            <a
              href={getWhatsAppHref()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat with Sonu Sonkar on WhatsApp"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-1)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${emailAddress}`}
              aria-label="Email Sonu Sonkar"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-1)] text-[var(--text-secondary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200"
            >
              <Mail className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 inline-flex h-9 items-center gap-1.5 rounded-full border border-[var(--border)] bg-transparent px-3.5 font-mono text-xs text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors duration-200"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Top
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
