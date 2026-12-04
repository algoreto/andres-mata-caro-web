import { motion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { heroWords, wordAt } from "../data/heroWords";
import { useMediaQuery } from "../lib/smoothScroll";
import Film from "./film/Film";
import { Lines } from "./sheet";
import { MaskLines } from "./ui";

const TAGLINE = "Estudio de arquitectura · Granada, desde 1993";
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

/** Index in heroWords of the scene on screen */
function useWord(video: React.RefObject<HTMLVideoElement | null>) {
  const [word, setWord] = useState(1); // the poster is the staircase
  useEffect(() => {
    let frame = requestAnimationFrame(function tick() {
      const v = video.current;
      if (v && v.readyState >= 2 && v.currentTime > 0) setWord(wordAt(v.currentTime));
      frame = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(frame);
  }, [video]);
  return word;
}

function WorkLink({ className = "" }: { className?: string }) {
  return (
    <a href="#obra" className={`group inline-flex items-center gap-3 label !text-[12px] py-1 ${className}`}>
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-[length:100%_1px] bg-[position:0_100%] pb-1 group-hover:bg-[length:0%_1px] transition-[background-size] duration-500 ease-[var(--ease-arch)]">
        Ver la obra
      </span>
      <span className="transition-transform duration-500 group-hover:translate-y-1">↓</span>
    </a>
  );
}

/**
 * The film crosses the page and splits the sentence in two. The scroll opens it until it fills the screen: the
 * two halves turn white along its edge and meet again over it.
 */
export default function Hero() {
  const host = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const word = useWord(video);
  const still = useMediaQuery("(prefers-reduced-motion: reduce)");

  const [{ w, h }, setSize] = useState({ w: document.documentElement.clientWidth, h: window.innerHeight });
  useEffect(() => {
    const ro = new ResizeObserver(() => setSize({ w: stage.current!.clientWidth, h: stage.current!.clientHeight }));
    ro.observe(stage.current!);
    return () => ro.disconnect();
  }, []);

  const { scrollYProgress } = useScroll({ target: host, offset: ["start start", "end end"] });
  const p = useTransform(() => {
    const t = still ? 0 : Math.min(scrollYProgress.get() / 0.84, 1);
    return t * t * (3 - 2 * t);
  });

  // Three columns on wide screens (also a phone on its side), one on tall ones
  const wide = w >= 1024 || w > h * 1.3;
  const low = h < 480;
  const head = w >= 768 ? 72 : 64;
  const y = (f: number) => head + (h - head) * f;
  const px = wide ? Math.min(w * 0.054, h * 0.094) : Math.min(w * 0.118, h * 0.085, 84);
  const lead = px * 1.06;
  const info = 124; // caption, tagline and link, under the second half on tall screens
  const from = wide
    ? { top: y(0.25), bottom: y(low ? 0.66 : 0.72) }
    : { top: Math.max(y(0.17), head + lead + 34), bottom: Math.min(y(0.6), h - lead * 2 - info - 58) };

  const top = useTransform(() => lerp(from.top, head, p.get()));
  const bottom = useTransform(() => lerp(from.bottom, h, p.get()));
  const side = w >= 768 ? 40 : 20;
  const x1 = wide ? w * 0.25 + 20 : side;
  const x2 = wide ? w * 0.625 + 20 : side;
  // Where the halves meet: three lines, low on the left
  const end = { x: wide ? w * 0.085 : side, y: h - lead * 3 - (low ? 64 : 104) };
  const first = { x: useTransform(() => lerp(x1, end.x, p.get())), y: useTransform(() => lerp(from.top - lead - 10, end.y, p.get())) };
  const rest = { x: useTransform(() => lerp(x2, end.x, p.get())), y: useTransform(() => lerp(from.bottom + 10, end.y + lead, p.get())) };

  const clipPath = useTransform(() => `inset(${top.get()}px 0px ${h - bottom.get()}px 0px)`);
  const fade = useTransform(() => Math.max(0, 1 - p.get() * 2.6));
  const early = useTransform(() => (fade.get() < 0.05 ? "none" : "auto"));
  const late = useTransform(() => Math.max(0, (p.get() - 0.86) / 0.14));
  const arrived = useTransform(() => (late.get() > 0.5 ? "auto" : "none"));
  const hidden = useTransform(() => (late.get() > 0.5 ? "visible" : "hidden"));

  // Dark letters under the film, white ones over it and only inside it: they change colour along its edge
  const halves = (light: boolean) => (
    <>
      <motion.span aria-hidden="true" style={first} className="absolute left-0 top-0 whitespace-nowrap">
        {light ? "Arquitectura" : <MaskLines onMount delay={0.5} lines={["Arquitectura"]} />}
      </motion.span>
      <motion.span aria-hidden="true" style={rest} className="absolute left-0 top-0 whitespace-nowrap">
        {light ? (
          <>
            <span className="block">que nace</span>
            <span className="block">del lugar.</span>
          </>
        ) : (
          <MaskLines onMount delay={0.75} lines={["que nace", <>del <span className="text-almagra">lugar.</span></>]} />
        )}
      </motion.span>
    </>
  );
  const type = "font-serif font-light tracking-[-0.025em] leading-[1.06]";

  return (
    <section ref={host} id="inicio" className="relative h-[230svh] motion-reduce:h-[100svh] bg-cal">
      <div ref={stage} className="sticky top-0 h-[100svh] min-h-[340px] overflow-hidden">
        <Lines x={["25%", "62.5%"]} y={[top, bottom]} />
        <h1 aria-label="Arquitectura que nace del lugar." className={type} style={{ fontSize: px }}>
          {halves(false)}
        </h1>
        <Film videoRef={video} slot={() => ({ x: 0, y: top.get(), w, h: bottom.get() - top.get() })} dim={() => Math.min(1, p.get() * 1.3)} />
        <motion.div aria-hidden="true" style={{ clipPath, fontSize: px }} className={`absolute inset-0 text-cal pointer-events-none ${type}`}>
          {halves(true)}
        </motion.div>
        <motion.div style={{ opacity: late, pointerEvents: arrived, visibility: hidden, left: end.x + 3 }} className={`absolute text-cal ${low ? "bottom-4" : "bottom-10"}`}>
          <WorkLink />
        </motion.div>
        <motion.div
          style={{ opacity: fade, pointerEvents: early, left: x1, ...(wide ? { top: from.bottom + 17 } : { bottom: 28 }) }}
          className={`absolute flex flex-col items-start ${low ? "gap-2" : "gap-5 lg:gap-6"}`}
        >
          <span className="text-[13px] text-pizarra/70 tabular-nums" aria-hidden="true">
            Lám. {String(word + 1).padStart(2, "0")}
            <span className="ml-4 text-pizarra">{heroWords[word].word}</span>
          </span>
          {!low && <span className="label text-pizarra/65 max-[389px]:!tracking-[0.09em] max-[350px]:!text-[10px] max-[350px]:!tracking-[0.05em]">{TAGLINE}</span>}
          <WorkLink className="hover:text-almagra transition-colors" />
        </motion.div>
      </div>
    </section>
  );
}
