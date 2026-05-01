import { motion } from "framer-motion";
import ScrollFloat from "@/components/ui/ScrollFloat";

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
    <ScrollFloat
      containerClassName="mb-4"
      textClassName="text-4xl md:text-5xl font-bold tracking-tight text-gradient"
      animationDuration={0.6}
      ease="back.out(1.5)"
      scrollStart="center bottom+=40%"
      scrollEnd="bottom bottom-=30%"
      stagger={0.02}
    >
      {title}
    </ScrollFloat>
    {description && <p className="text-muted-foreground text-lg">{description}</p>}
  </motion.div>
);
