import { motion } from "motion/react";
import type { ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;

/** Headline whose lines slide up from behind a mask. */
export function MaskLines({
  lines,
  className = "",
  delay = 0,
  onMount = false,
}: {
  lines: ReactNode[];
  className?: string;
  delay?: number;
  onMount?: boolean;
}) {
  return (
    <motion.span
      className={`block ${className}`}
      initial="hidden"
      {...(onMount ? { animate: "shown" } : { whileInView: "shown", viewport: { once: true, margin: "-10%" } })}
    >
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pt-[0.14em] -mt-[0.14em] pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className="block"
            variants={{ hidden: { y: "105%" }, shown: { y: "0%" } }}
            transition={{ duration: 1.1, ease: EASE, delay: delay + i * 0.09 }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </motion.span>
  );
}
