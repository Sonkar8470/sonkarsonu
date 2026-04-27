import { motion } from "framer-motion";

interface Props {
  eyebrow: string;
  title: string;
  description?: string;
}

export const SectionHeading = ({ eyebrow, title, description }: Props) => (
  <motion.div
    initial={{ opacity: 0, x: -30 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.6 }}
    className="mb-16 max-w-3xl"
  >
    <p className="font-mono text-sm text-primary mb-3 flex items-center gap-2">
      <span className="w-8 h-px bg-gradient-to-r from-primary to-transparent" />
      {eyebrow}
    </p>
    <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-4">
      {title.split(" ").map((word, i, arr) =>
        i === arr.length - 1 ? (
          <span key={i} className="text-gradient">{word}</span>
        ) : (
          <span key={i}>{word} </span>
        )
      )}
    </h2>
    {description && <p className="text-muted-foreground text-lg">{description}</p>}
  </motion.div>
);
