import { projects } from "../data/projects";
import { municipalities } from "../data/territory";
import { CELL, COLUMNS, H2, Section } from "./sheet";
import { MaskLines } from "./ui";

const FOUNDED = 1993;

const team = [
  { name: "Andrés Carlos Mata Caro", role: "Arquitecto" },
  { name: "Javier Sánchez Pineda", role: "Arquitecto técnico" },
  { name: "José García Vargas", role: "Técnico superior en proyectos de edificación" },
];

const collaborators = [
  { name: "Rubén Yeste Martín", role: "Ingeniero de caminos, canales y puertos" },
  { name: "José Luis Martínez Fajardo", role: "Geógrafo · consultor ambiental" },
  { name: "Carlos Sánchez Tarifa", role: "Arqueólogo" },
  { name: "José Solana Jiménez", role: "Topógrafo · arquitecto técnico" },
];

const facts = [
  ["Fundación", FOUNDED],
  ["Municipios con obra", municipalities.length],
  ["Proyectos publicados", projects.length],
  ["Colegiado en", "COA Granada"],
];

export default function Studio() {
  return (
    <Section id="estudio" name="Estudio">
      <div className={COLUMNS}>
        <h2 className={`${H2} ${CELL} lg:col-start-2 pt-10 pb-12 lg:pt-28 lg:pb-24`}>
          <MaskLines lines={[`${new Date().getFullYear() - FOUNDED} años haciendo`, "arquitectura", <span className="text-almagra">en Granada.</span>]} />
        </h2>
      </div>

      <div className={`${COLUMNS} border-t border-pizarra/20`}>
        <figure>
          <img src="/andres.jpg" alt="Andrés Mata Caro, arquitecto" loading="lazy" className="w-full aspect-[4/5] object-cover object-top graded" />
          <figcaption className="px-5 md:px-10 py-3.5 text-[13px] text-pizarra/70">Andrés Mata Caro, arquitecto</figcaption>
        </figure>
        <div className={`${CELL} py-8 lg:py-5 space-y-5 text-[16px] leading-relaxed text-pizarra/80`}>
          <p>
            El estudio se funda en {FOUNDED} y acumula una dilatada experiencia en la redacción, tramitación y ejecución de todo tipo
            de proyectos, tanto de edificación como de urbanismo, contando con un equipo pluridisciplinar de arquitectos, ingenieros,
            geógrafos y topógrafos.
          </p>
          <p>
            Nuestro trabajo no termina al entregar el proyecto: ese es el momento en que empieza a materializarse lo proyectado. La
            dirección de obra es la hora de la verdad, y acompañamos al cliente en ella.
          </p>
        </div>
        <dl className="border-t border-pizarra/20 lg:border-t-0">
          {facts.map(([label, value]) => (
            <div key={label} className={`${CELL} flex items-baseline justify-between gap-6 py-4 lg:pr-10 border-b border-pizarra/20 max-lg:last:border-b-0`}>
              <dt className="text-[14px] text-pizarra/70">{label}</dt>
              <dd className="font-serif font-light text-[26px] leading-none tabular-nums">{value}</dd>
            </div>
          ))}
        </dl>
      </div>

      <div className={`${COLUMNS} border-t border-pizarra/20`}>
        {[
          { title: "Equipo", people: team, start: "lg:col-start-2" },
          { title: "Colaboran", people: collaborators, start: "border-t border-pizarra/20 lg:border-t-0" },
        ].map((group) => (
          <div key={group.title} className={`${CELL} ${group.start} pt-4 pb-10 lg:pb-16`}>
            <h3 className="text-[13px] text-pizarra/70 mb-5">{group.title}</h3>
            <ul className="space-y-3.5">
              {group.people.map((p) => (
                <li key={p.name}>
                  <span className="block text-[16px]">{p.name}</span>
                  <span className="block text-[14px] text-pizarra/65">{p.role}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
