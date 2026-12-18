import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.5, ease: "easeOut" }}
      className="max-w-2xl mb-12 md:mb-14"
    >
      <div className="inline-flex items-center gap-2.5 mb-3">
        <span className="h-px w-5 bg-[var(--accent)]" aria-hidden="true" />
        <span className="ds-eyebrow">{eyebrow}</span>
      </div>
      <h2 className="text-[var(--text-primary)]">{title}</h2>
      {description && (
        <p className="mt-4 text-base sm:text-[17px] text-[var(--text-secondary)] leading-[1.65]">
          {description}
        </p>
      )}
    </motion.div>
  );
}
