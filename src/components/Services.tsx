import { CELL, COLUMNS, H2, Section } from "./sheet";
import { MaskLines } from "./ui";

// Based on the service catalogue of the studio's previous website
const services = [
  {
    title: "Edificación",
    text: "Proyectos de obra nueva: vivienda unifamiliar, bloques de viviendas, hoteles, edificios comerciales, industriales y equipamientos públicos.",
    tags: ["Obra nueva", "Vivienda", "Hotelero", "Equipamientos"],
  },
  {
    title: "Rehabilitación",
    text: "Reforma y rehabilitación de edificios existentes, cambios de uso y conservación del patrimonio y la arquitectura tradicional.",
    tags: ["Reforma", "Cambio de uso", "Patrimonio"],
  },
  {
    title: "Urbanismo",
    text: "Planeamiento general, planes parciales y especiales, proyectos de urbanización y reparcelación para ayuntamientos y promotores.",
    tags: ["PGOU", "Planes parciales", "Urbanización"],
  },
  {
    title: "Asesoramiento",
    text: "Estudio previo a la compra de terrenos, legalizaciones y expedientes de AFO, informes periciales, tasaciones y trámites con la Administración.",
    tags: ["Terrenos", "Legalización", "AFO", "Peritajes"],
  },
  {
    title: "Dirección de obra",
    text: "Seguimiento y control de la ejecución, licitación, adjudicación y liquidación. El momento en que el proyecto se hace realidad.",
    tags: ["Supervisión", "Licitación", "Liquidación"],
  },
];

export default function Services() {
  return (
    <Section id="servicios" name="Servicios">
      <div className={COLUMNS}>
        <h2 className={`${H2} ${CELL} lg:col-start-2 pt-10 pb-12 lg:pt-28 lg:pb-24`}>
          <MaskLines lines={["Del primer croquis", <>a la última <span className="text-almagra">piedra.</span></>]} />
        </h2>
      </div>
      <ul>
        {services.map((s) => (
          <li key={s.title} className={`${COLUMNS} border-t border-pizarra/20`}>
            <h3 className="px-5 md:px-10 pt-6 lg:py-6 font-serif font-light text-[27px] leading-tight tracking-[-0.015em]">{s.title}</h3>
            <p className={`${CELL} pt-3 lg:py-7 text-[16px] leading-relaxed text-pizarra/80`}>{s.text}</p>
            <p className={`${CELL} pt-3 pb-7 lg:py-7 lg:pr-10 text-[14px] leading-relaxed text-pizarra/65`}>{s.tags.join(", ")}</p>
          </li>
        ))}
      </ul>
    </Section>
  );
}
