import { useEffect, useRef, type RefObject } from "react";
import { approach, createRenderer, reducedMotion, trackPointer, type Rect } from "./renderer";

const POSTER = "/video/hero.webp";

/**
 * The hero film, inside a rectangle of a stage-sized canvas that is read on every frame, so it can grow with the
 * scroll without resizing anything. It arrives as a drawing that fills in with colour; under the cursor it turns
 * back into drawing. Where there is no cursor, that window opens by itself now and then.
 */
export default function Film({ videoRef, slot, dim }: { videoRef: RefObject<HTMLVideoElement | null>; slot: () => Rect; dim: () => number }) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const live = useRef({ slot, dim });
  live.current = { slot, dim };
  const small = window.matchMedia("(max-width: 767px)").matches;

  useEffect(() => {
    const el = host.current!;
    const video = videoRef.current!;
    const reduced = reducedMotion();
    const { pointer, stop } = trackPointer(el);
    const poster = new Image();
    let still = false; // the poster is already on the GPU
    const renderer = createRenderer(canvas.current!, () => {
      still = false;
    });

    const at = { x: 0, y: 0 };
    let on = 0;
    let alone = 0; // seconds without a pointer
    let frame = 0;
    let last = performance.now();
    const born = last;

    const draw = (now: number, dt: number) => {
      const box = live.current.slot();
      if (!renderer) {
        // No WebGL: the plain film in its place
        Object.assign(video.style, { opacity: "1", left: `${box.x}px`, top: `${box.y}px`, width: `${box.w}px`, height: `${box.h}px` });
        return;
      }
      const playing = !reduced && video.readyState >= 2 && video.videoWidth > 0;
      if (playing) renderer.upload(video);
      else if (!still && poster.complete && poster.naturalWidth) {
        renderer.upload(poster);
        still = true;
      }

      const t = reduced ? 1 : Math.min(Math.max((now - born) / 1000 - 0.3, 0) / 1.9, 1);
      const over = pointer.inside && pointer.x >= box.x && pointer.x <= box.x + box.w && pointer.y >= box.y && pointer.y <= box.y + box.h;
      let goal = over ? { x: pointer.x, y: pointer.y } : null;
      // Never by itself while the headline is crossing the film; once it has arrived, only above it
      const dark = live.current.dim();
      alone = over || t < 1 || (dark > 0.02 && dark < 1) ? 0 : alone + dt;
      if (!goal && alone > 2.5) {
        // By itself: four seconds open every nine, each time somewhere else, drifting slowly
        const turn = Math.floor((alone - 2.5) / 9);
        const s = (alone - 2.5) % 9;
        if (s < 4.2) goal = { x: box.x + box.w * ([0.4, 0.66, 0.54][turn % 3] + s * 0.018), y: box.y + box.h * (dark ? 0.27 : [0.46, 0.4, 0.52][turn % 3]) };
      }
      if (goal && !reduced) {
        const k = on < 0.02 ? 1 : approach(dt, over ? 9 : 3);
        at.x += (goal.x - at.x) * k;
        at.y += (goal.y - at.y) * k;
      }
      on += ((goal && !reduced && t === 1 ? 1 : 0) - on) * approach(dt, over ? 5 : 3);

      renderer.render({
        width: el.clientWidth,
        height: el.clientHeight,
        slot: box,
        open: 1 - Math.pow(1 - t, 3),
        on,
        ptr: at,
        graded: true,
        seed: reduced ? 3 : Math.floor(now / 70) % 97, // the grain changes 14 times a second
        dim: live.current.dim(),
      });
    };

    const loop = (now: number) => {
      draw(now, Math.min((now - last) / 1000, 0.05));
      last = now;
      frame = requestAnimationFrame(loop);
    };
    const once = () => !frame && draw(performance.now(), 0);
    const seen = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (reduced) return once();
      if (entry.isIntersecting) {
        video.play().catch(() => {});
        last = performance.now();
        frame = requestAnimationFrame(loop);
      } else video.pause();
    });
    seen.observe(el);
    const resizing = new ResizeObserver(once);
    resizing.observe(el);
    poster.onload = once;
    poster.src = POSTER;

    return () => {
      cancelAnimationFrame(frame);
      seen.disconnect();
      resizing.disconnect();
      stop();
      poster.onload = null;
      renderer?.dispose();
    };
  }, [videoRef]);

  return (
    <div ref={host} className="absolute inset-0">
      <video
        ref={videoRef}
        src={small ? "/video/hero-720.mp4" : "/video/hero.mp4"}
        poster={POSTER}
        muted
        loop
        playsInline
        autoPlay={!reducedMotion()}
        preload="auto"
        aria-hidden="true"
        tabIndex={-1}
        className="absolute left-0 top-0 w-px h-px opacity-0 object-cover pointer-events-none"
      />
      <p className="sr-only">
        Vídeo sin sonido. Un cordel con polvo de almagra golpea una pared encalada; la sombra de un hombre sube una escalera que no
        existe; un arco de piedra se sostiene solo al caer su puntal; una mujer cruza una casa hecha de sábanas; la tinta dibuja
        bóvedas en el agua y una brocha de cal vuelve a dejar la pared en blanco. Las imágenes son una pieza artística, no obras del
        estudio.
      </p>
      <canvas ref={canvas} className="absolute inset-0 w-full h-full" aria-hidden="true" />
    </div>
  );
}
