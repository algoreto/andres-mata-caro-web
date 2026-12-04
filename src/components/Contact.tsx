import { CELL, COLUMNS, Section } from "./sheet";
import { MaskLines } from "./ui";

const MAIL = "andresmata@coagranada.org";
const link = "w-fit bg-[linear-gradient(currentColor,currentColor)] bg-no-repeat bg-[length:0%_1px] bg-[position:0_100%] hover:bg-[length:100%_1px] hover:text-almagra transition-[background-size,color] duration-500 ease-[var(--ease-arch)]";

export default function Contact() {
  return (
    <Section id="contacto" name="Contacto">
      <div className={COLUMNS}>
        <h2 className={`${CELL} lg:col-start-2 lg:col-span-2 pt-10 pb-14 lg:pt-32 lg:pb-32 font-serif font-light tracking-[-0.03em] leading-[1.04] text-[14vw] sm:text-[11vw] lg:text-[6.4vw]`}>
          <a href={`mailto:${MAIL}`} className="block">
            <MaskLines lines={["Hablemos de", <>su <span className="text-almagra">proyecto.</span></>]} />
          </a>
        </h2>
      </div>
      <div className={`${COLUMNS} border-t border-pizarra/20 text-[17px] leading-relaxed [&>div]:pt-4 [&>div]:pb-8 lg:[&>div]:pb-24 [&>div+div]:border-t lg:[&>div+div]:border-t-0 [&>div+div]:border-pizarra/20`}>
        <div className="px-5 md:px-10">
          <h3 className="text-[13px] text-pizarra/70 mb-3">Teléfono</h3>
          <a href="tel:+34958521955" className={`block ${link}`}>958 52 19 55</a>
          <a href="tel:+34616479446" className={`block ${link}`}>616 47 94 46</a>
        </div>
        <div className={CELL}>
          <h3 className="text-[13px] text-pizarra/70 mb-3">Correo</h3>
          <a href={`mailto:${MAIL}`} className={`block ${link}`}>{MAIL}</a>
        </div>
        <div className={CELL}>
          <h3 className="text-[13px] text-pizarra/70 mb-3">Estudio</h3>
          <a
            href="https://www.google.com/maps/search/?api=1&query=Calle+Buensuceso+1+18002+Granada"
            target="_blank"
            rel="noreferrer"
            className="group block w-fit hover:text-almagra transition-colors"
          >
            Calle Buensuceso 1, 3º A
            <br />
            18002 Granada
          </a>
        </div>
      </div>
    </Section>
  );
}
