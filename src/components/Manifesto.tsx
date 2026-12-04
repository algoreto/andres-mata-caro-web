import { useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { projectImageUrl, projects } from "../data/projects";
import Plate from "./film/Plate";
import { CELL, COLUMNS, Section } from "./sheet";

const house = projects.find((p) => p.slug === "vivienda-vacacional-niguelas")!;
const cover = house.images[1];

const TEXT = "font-serif font-light tracking-[-0.02em] leading-[1.14] text-[7.6vw] sm:text-[5.4vw] lg:text-[2.55vw]";

/**
 * The studio's own words (from the previous website) around one of its houses, which goes from drawing to
 * photograph with the scroll: first what has to be built, then what it is built for.
 */
export default function Manifesto() {
  const plate = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: plate, offset: ["start 0.8", "end 0.75"] });
  const progress = useTransform(scrollYProgress, (v) => Math.min(Math.max(v, 0), 1));

  return (
    <Section name="Manifiesto">
      <div className={COLUMNS}>
        <p className={`${TEXT} ${CELL} lg:col-start-2 pt-10 pb-10 lg:pt-28 lg:pb-8`}>
          Nos interesa la arquitectura hecha a la medida del hombre: que se pueda construir, que se pueda costear, que se pueda
          mantener.
        </p>
      </div>
      <div ref={plate}>
        <Plate src={projectImageUrl(cover)} alt={`${house.title} en Nigüelas. ${cover.alt}`} progress={progress} className="h-[46svh] lg:h-[74svh]" />
      </div>
      <div className={COLUMNS}>
        <p className="px-5 md:px-10 pt-4 text-[13px] text-pizarra/70">
          {house.title}
          <span className="block">{house.location}</span>
        </p>
        <p className={`${TEXT} ${CELL} lg:col-start-3 pt-10 pb-16 lg:pt-6 lg:pb-28`}>
          Que se pueda disfrutar y, también, que sea <span className="text-almagra">bella</span> y provoque{" "}
          <span className="text-almagra">emociones.</span>
        </p>
      </div>
    </Section>
  );
}
