import { useState } from "react";
import { projectImageUrl, projects, type Category, type ImageKind, type Project } from "../data/projects";
import { municipalityOf } from "../data/territory";
import { useMediaQuery } from "../lib/smoothScroll";
import Plate from "./film/Plate";
import { CELL, COLUMNS, H2, Section } from "./sheet";
import { MaskLines } from "./ui";

const filters: ("Todos" | Category)[] = ["Todos", "Edificación", "Urbanismo"];
const INITIAL_ROWS = 10;
const of = (f: (typeof filters)[number]) => (f === "Todos" ? projects : projects.filter((p) => p.category === f));

export const KIND: Record<ImageKind, string> = { photo: "Fotografía", render: "Infografía", aerial: "Vista aérea", plan: "Plano" };

export default function ProjectIndex({ onOpen }: { onOpen: (p: Project) => void }) {
  const [filter, setFilter] = useState<(typeof filters)[number]>("Todos");
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState(projects[0]);
  const wide = useMediaQuery("(min-width: 1024px)");

  const all = of(filter);
  const list = expanded ? all : all.slice(0, INITIAL_ROWS);
  const cover = active.images[0];

  const choose = (f: (typeof filters)[number]) => {
    setFilter(f);
    setActive(of(f)[0]);
  };

  return (
    <Section id="obra" name="Obra">
      <div className={COLUMNS}>
        <h2 className={`${H2} ${CELL} lg:col-start-2 pt-10 pb-8 lg:pt-28 lg:pb-24`}>
          <MaskLines lines={["Índice de", <span className="text-almagra">proyectos</span>]} />
        </h2>
        <div className={`${CELL} flex flex-wrap items-end gap-x-7 gap-y-2 pb-8 lg:pb-[18px]`} role="group" aria-label="Filtrar proyectos">
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => choose(f)}
              aria-pressed={filter === f}
              className={`py-2 text-[15px] transition-colors ${filter === f ? "text-almagra" : "text-pizarra/70 hover:text-pizarra"}`}
            >
              {f} <span className="ml-1 text-[12px] tabular-nums">{of(f).length}</span>
            </button>
          ))}
        </div>
      </div>

      <div className={`${COLUMNS} border-t border-pizarra/20`}>
        <div className="lg:col-span-2">
          <ul>
            {list.map((p) => (
              <li key={p.slug} className="border-b border-pizarra/20">
                <button
                  onClick={() => onOpen(p)}
                  onMouseEnter={() => setActive(p)}
                  onFocus={() => setActive(p)}
                  className={`w-full flex items-center gap-5 px-5 md:px-10 lg:px-0 py-3 lg:py-0 text-left transition-colors duration-300 lg:gap-0 lg:grid lg:grid-cols-[40%_60%] lg:items-baseline ${wide && p === active ? "text-almagra" : ""}`}
                >
                  <img
                    src={projectImageUrl(p.images[0])}
                    alt=""
                    loading="lazy"
                    className={`lg:hidden shrink-0 w-[112px] sm:w-[160px] aspect-[4/3] object-cover ${p.images[0].kind === "plan" ? "" : "graded"}`}
                  />
                  <span className="lg:contents">
                    <span className="block lg:order-2 lg:px-5 lg:py-[17px] font-serif font-light text-[21px] lg:text-[25px] leading-[1.15] tracking-[-0.015em]">{p.title}</span>
                    <span className={`block mt-1.5 lg:mt-0 lg:order-1 lg:px-10 text-[14px] ${wide && p === active ? "" : "text-pizarra/65"}`}>{municipalityOf(p)}</span>
                  </span>
                </button>
              </li>
            ))}
          </ul>
          {all.length > INITIAL_ROWS && (
            <div className="lg:pl-[40%]">
              <button
                onClick={() => {
                  if (expanded) document.getElementById("obra")?.scrollIntoView({ behavior: "smooth" });
                  setExpanded(!expanded);
                }}
                className={`${CELL} group py-6 text-[15px] hover:text-almagra transition-colors`}
              >
                {expanded ? "Ver menos" : `Ver los ${all.length} proyectos`}
                <span className={`inline-block ml-3 transition-transform duration-500 ${expanded ? "rotate-180" : "group-hover:translate-y-1"}`}>↓</span>
              </button>
            </div>
          )}
        </div>

        {wide && (
          <div>
            <div className="sticky top-[72px]">
              <button onClick={() => onOpen(active)} className="block w-full text-left" aria-label={`Abrir ${active.title}, ${active.location}`} tabIndex={-1}>
                <Plate src={projectImageUrl(cover)} alt="" plain={cover.kind === "plan"} className="aspect-[4/3]" />
                <span className="flex justify-between gap-6 px-5 pr-10 py-3.5 text-[13px] text-pizarra/70">
                  <span>
                    <span className="text-pizarra">{active.title}</span>
                    <span className="block">{active.location}</span>
                  </span>
                  <span className="shrink-0">{KIND[cover.kind]}</span>
                </span>
              </button>
            </div>
          </div>
        )}
      </div>
    </Section>
  );
}
