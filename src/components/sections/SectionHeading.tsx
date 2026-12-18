import { motion } from "framer-motion";

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
}

export function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className="max-w-2xl mb-12 md:mb-14"
    >
      <div className="inline-flex items-center gap-2 mb-3">
        <span className="h-px w-6 bg-gradient-to-r from-cyan-400 to-indigo-500" />
        <span className="font-mono text-xs uppercase tracking-[0.18em] text-cyan-400">
          {eyebrow}
        </span>
      </div>
      <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em] text-slate-50">
        {title}
      </h2>
      {description && (
        <p className="mt-3 text-base text-slate-400 leading-relaxed">
          {description}
        </p>
      )}
    </motion.div>
  );
}
