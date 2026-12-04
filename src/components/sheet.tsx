import { motion, type MotionValue } from "motion/react";
import type { ReactNode } from "react";
import { EASE } from "./ui";

/**
 * The whole page is one sheet: two vertical construction lines, at 25 % and 62.5 %, run from the hero to the
 * footer and everything rests on them. On a phone only the horizontal lines remain.
 */
export const COLUMNS = "lg:grid lg:grid-cols-[25%_37.5%_37.5%]";

type Pos = string | number | MotionValue<number>;

/** Hairlines that cross the hero; they are drawn when the page arrives. */
export function Lines({ x = [], y = [] }: { x?: Pos[]; y?: Pos[] }) {
  const t = (i: number) => ({ duration: 1.7, ease: EASE, delay: 0.15 + i * 0.08 });
  return (
    <div className="absolute inset-0 pointer-events-none" aria-hidden="true">
      {y.map((top, i) => (
        <motion.i
          key={`y${i}`}
          style={{ top }}
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={t(i)}
          className={`absolute inset-x-0 h-px bg-pizarra/20 ${i % 2 ? "origin-right" : "origin-left"}`}
        />
      ))}
      {x.map((left, i) => (
        <motion.i
          key={`x${i}`}
          style={{ left }}
          initial={{ scaleY: 0 }}
          animate={{ scaleY: 1 }}
          transition={t(i + 1)}
          className={`absolute inset-y-0 w-px bg-pizarra/20 hidden lg:block ${i % 2 ? "origin-bottom" : "origin-top"}`}
        />
      ))}
    </div>
  );
}

/** Everything under the hero, with the same two vertical lines behind it */
export function Sheet({ children }: { children: ReactNode }) {
  return (
    <div className="relative bg-cal">
      <div className="hidden lg:block absolute inset-0 pointer-events-none" aria-hidden="true">
        <i className="absolute inset-y-0 left-1/4 w-px bg-pizarra/20" />
        <i className="absolute inset-y-0 left-[62.5%] w-px bg-pizarra/20" />
      </div>
      <div className="relative">{children}</div>
    </div>
  );
}

/** A section: its name in the first bay, like the caption of a drawing, and a horizontal line above */
export function Section({ id, name, children }: { id?: string; name?: string; children: ReactNode }) {
  return (
    <section id={id} className="relative border-t border-pizarra/20 scroll-mt-[63px] md:scroll-mt-[71px]">
      {name && <p className="px-5 md:px-10 pt-4 text-[13px] text-pizarra/70 lg:absolute lg:left-0 lg:top-0">{name}</p>}
      {children}
    </section>
  );
}

export const H2 = "font-serif font-light tracking-[-0.025em] leading-[1.08] text-[10.4vw] sm:text-[8vw] lg:text-[4vw]";
/** Padding of a text that hangs from a line */
export const CELL = "px-5 md:px-10 lg:px-5";
