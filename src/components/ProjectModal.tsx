import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { projectImageUrl, type Project } from "../data/projects";
import { lockScroll } from "../lib/smoothScroll";
import { KIND } from "./ProjectIndex";
import { EASE } from "./ui";

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [index, setIndex] = useState(0);
  const close = useRef<HTMLButtonElement>(null);
  const total = project?.images.length ?? 0;

  const go = useCallback((delta: number) => setIndex((i) => (i + delta + total) % total), [total]);

  useEffect(() => setIndex(0), [project]);

  useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    const opener = document.activeElement as HTMLElement | null;
    close.current?.focus();
    lockScroll(true);
    window.addEventListener("keydown", onKey);
    return () => {
      lockScroll(false);
      opener?.focus({ preventScroll: true });
      window.removeEventListener("keydown", onKey);
    };
  }, [project, go, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal"
          initial={{ clipPath: "inset(100% 0 0 0)" }}
          animate={{ clipPath: "inset(0% 0 0 0)" }}
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          transition={{ duration: 0.9, ease: EASE }}
          className="fixed inset-0 z-[60] bg-cal flex flex-col lg:flex-row"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
          data-lenis-prevent
        >
          <button
            ref={close}
            onClick={onClose}
            className="absolute top-0 right-0 z-10 h-16 md:h-[72px] px-5 md:px-10 bg-cal text-[14px] hover:text-almagra transition-colors"
          >
            Cerrar
          </button>

          <div className="relative flex-1 min-h-0 min-w-0 flex flex-col p-5 pt-[72px] md:p-10 md:pt-[84px]">
            <div className="relative flex-1 min-h-0 flex items-center justify-center">
              <AnimatePresence mode="wait">
                <motion.img
                  key={project.images[index].file}
                  src={projectImageUrl(project.images[index])}
                  alt={project.images[index].alt}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, ease: EASE }}
                  className={`max-w-full max-h-full object-contain ${project.images[index].kind === "plan" ? "" : "graded"}`}
                />
              </AnimatePresence>

              {total > 1 && (
                <>
                  <button onClick={() => go(-1)} className="absolute left-0 inset-y-0 w-1/3 cursor-w-resize" aria-label="Imagen anterior" />
                  <button onClick={() => go(1)} className="absolute right-0 inset-y-0 w-1/3 cursor-e-resize" aria-label="Imagen siguiente" />
                </>
              )}
            </div>

            {total > 1 && (
              <div className="mt-5 flex items-center gap-5">
                <button onClick={() => go(-1)} className="font-serif text-2xl hover:text-almagra transition-colors" aria-label="Imagen anterior">
                  ←
                </button>
                <div className="overflow-x-auto flex-1">
                  <div className="flex gap-2 w-max mx-auto">
                    {project.images.map((image, i) => (
                      <button
                        key={image.file}
                        onClick={() => setIndex(i)}
                        className={`shrink-0 w-16 h-11 md:w-20 md:h-14 overflow-hidden transition-opacity ${i === index ? "opacity-100 outline outline-1 outline-offset-2 outline-pizarra" : "opacity-40 hover:opacity-80"}`}
                        aria-label={`Ver imagen ${i + 1}`}
                      >
                        <img src={projectImageUrl(image)} alt="" className="w-full h-full object-cover" loading="lazy" />
                      </button>
                    ))}
                  </div>
                </div>
                <button onClick={() => go(1)} className="font-serif text-2xl hover:text-almagra transition-colors" aria-label="Imagen siguiente">
                  →
                </button>
              </div>
            )}
          </div>

          <aside className="lg:w-[37.5%] lg:max-w-[560px] shrink-0 border-t lg:border-t-0 lg:border-l border-pizarra/20 p-5 md:p-10 lg:px-5 lg:pt-[120px] lg:pb-5 overflow-y-auto max-h-[42vh] lg:max-h-none flex flex-col">
            <h3 className="font-serif font-light text-[30px] lg:text-[42px] leading-[1.08] tracking-[-0.025em] lg:pr-5">{project.title}</h3>
            <p className="mt-5 text-[16px] leading-relaxed text-pizarra/80 lg:max-w-[46ch]">{project.description}</p>
            <dl className="mt-8 lg:mt-auto lg:-mx-5 text-[14px]">
              {[
                ["Lugar", project.location],
                ["Tipo", project.subcategory],
                [KIND[project.images[index].kind], project.images[index].alt],
              ].map(([label, value]) => (
                <div key={label} className="flex gap-6 lg:px-5 lg:pr-10 py-3 border-t border-pizarra/20">
                  <dt className="w-24 shrink-0 text-pizarra/70">{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
