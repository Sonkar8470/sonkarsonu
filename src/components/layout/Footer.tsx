import { Github, Linkedin, Mail, ArrowUp, Heart } from "lucide-react";
import { personalInfo } from "@/lib/data";

export const Footer = () => {
  const scrollTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="border-t border-white/5 py-10 px-6 md:px-12 relative">
      <div className="container max-w-6xl flex flex-col md:flex-row items-center justify-between gap-6">
        <p className="text-sm text-muted-foreground flex items-center gap-1.5">
          © 2026 {personalInfo.name}. Built with React &
          <Heart className="w-3.5 h-3.5 text-primary fill-primary" />
        </p>

        <div className="flex items-center gap-4">
          {[
            { Icon: Github, href: personalInfo.github, label: "GitHub" },
            { Icon: Linkedin, href: personalInfo.linkedin, label: "LinkedIn" },
            { Icon: Mail, href: `mailto:${personalInfo.email}`, label: "Email" },
          ].map(({ Icon, href, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Icon className="w-5 h-5" />
            </a>
          ))}
          <button
            onClick={scrollTop}
            aria-label="Back to top"
            className="ml-2 w-9 h-9 rounded-full bg-gradient-primary flex items-center justify-center shadow-glow hover:scale-110 transition-transform"
          >
            <ArrowUp className="w-4 h-4 text-primary-foreground" />
          </button>
        </div>
      </div>
    </footer>
  );
};
