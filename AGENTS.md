# Andrés Mata Caro – web de arquitectura

Vite + React 19 + Tailwind v4 + motion + Lenis (smooth scroll). Single page composed in `src/App.tsx` from `src/components/`.

## Design language ("entre la cal y el hormigón")
- The client wants it to look like a serious practice. The whole page is **one sheet of drawing**: two vertical construction lines (25 % and 62.5 %, `src/components/sheet.tsx`) run from the hero to the footer, horizontal hairlines (`border-pizarra/20`) separate everything, and text hangs 20 px from a line. Nothing crosses a line except images. On phones only the horizontal lines remain.
- Discarded for being childish, do not bring back: tickers, counters that count up, pill tags, rows that fill with colour, previews that chase the cursor, big numbered eyebrows ("01 — Estudio"), physics and toys in the hero.
- Palette tokens in `src/index.css`: `cal` (the only background), `cal-2`, `piedra`, `pizarra` (ink), `almagra` (red earth: one or two words per headline, active state), `almagra-claro` (accent on dark).
- Type: headlines `font-serif` Source Serif 4 always `font-light`, tight tracking, emphasis only with almagra – never italics. `font-sans` Geist for text. Captions and section names are 13 px, normal case; the uppercase `label` utility is kept for the hero, the header clock and the footer.
- Motion: headlines rise once from a mask (`MaskLines`, `ui.tsx`) and images go from drawing to picture. Nothing else enters or loops. Trigger `whileInView` on a container that has a real size.
- Photos/renders use the `graded` utility. The client wants vivid colours: never desaturate or sepia-tone images.
- Scroll locking must go through `lockScroll()` in `src/lib/smoothScroll.ts` (stops Lenis too).
- Headless Chrome reports `hover: none`; to test hover-only UI launch it with `--blink-settings=primaryHoverType=2,availableHoverTypes=2,primaryPointerType=4,availablePointerTypes=4`.

## Brand
- Logo: `src/components/Logo.tsx`, generated from `assets/logos/arrow-2-telos/04-editorial.svg` (cropped viewBox, `currentColor`). Use it in header, menu and footer.
- Header (`Nav.tsx`): simple fixed full-width bar, solid `bg-cal` + thin bottom border (never transparent). Current section highlighted in almagra (scroll spy via IntersectionObserver).
- Footer (`Footer.tsx` + `FooterAnimation.tsx`): Stanzza-like layout; full-width "line boil" animation cycling 4 ink frames (`public/footer/casa-1..4.webp`, made from `assets/animation/casa-dibujo-v2/imagen3-6.png`: same crop 2752x870+0+320, paper removed, ink as alpha tinted pizarra).

## Hero ("Reunida" + "Dibujo")
- `Hero.tsx`: the film crosses the page and splits the sentence "Arquitectura / que nace del lugar." With the scroll (section of 230svh, sticky stage) it opens to full screen; the halves turn from ink to white along its edge (dark text under the canvas, white copy clipped to the film) and meet again low on the left. The film is darkened there so the white text can be read on any shot.
- Layout: `wide` (≥1024 px or a phone on its side) uses the three columns, otherwise one. Sizes depend on width *and* height; check 320×520, 375×553, 390×664, 768×1024 and 844×390 after touching it.
- The caption ("Lám. 02 Sombra") names the scene on screen: `src/data/heroWords.ts`.
- `src/components/film/`: `shader.ts` (the effect), `renderer.ts` (WebGL2, survives a lost context), `Film.tsx` (hero video), `Plate.tsx` (project images). The effect "Dibujo" is worked out live from the image itself (edges, hatching, reds as red ink): the picture arrives as a drawing and is filled in from the left, and under the cursor a window turns back into drawing with construction lines through its sides. Without a cursor (touch) that window opens by itself every few seconds, never while the headline is crossing. No WebGL: plain video/photo. Reduced motion: still image, no scroll opening.
- The film finish ("Película": one exposure, one red, one blue, halation, grain) is also in the shader and only applies to the hero (`graded`). Project photos are never recoloured.
- The film: `public/video/hero.mp4` (1080p), `hero-720.mp4` (phones), `hero.webp` (poster). Edited by `assets/video/hero/montar.py <ffmpeg>` from the MAGI-2 clips in `assets/video/hero/clips/`; it also writes `src/data/heroCuts.ts`. Carlos chose every shot: do not add others without asking. It is an art piece, not the studio's work: no façade or whole building appears, and the screen-reader text and the footer note say so.

## Page
- `Studio`, `Manifesto` (the studio's literal words, split by a real house that goes from drawing to photograph with the scroll), `Services`, `ProjectIndex`, `Contact`, all inside `Sheet`. Use `Section`, `COLUMNS`, `CELL` and `H2` from `sheet.tsx`.
- `ProjectIndex` (id `obra`): list on two columns and one sticky plate on the third that changes with the row; thumbnails in the rows below 1024 px. The caption says what the image is (Fotografía, Infografía, Vista aérea, Plano). Plans are shown as they are, without the drawing effect.

## Commands
- `npm run dev` – dev server (port 3000, falls back to next free port)
- `npm run lint` – type check (`tsc --noEmit`, also covers `scripts/`)
- `npm run build` – production build
- `npm run images` – build project images: uses `assets/retouched/<id>-profesional.png` when present (or the `retouched` field), otherwise a local upscale of the original
- `npm run images -- --ai [--force] [--only=<slug>|<slug>/01.jpg]` – AI retouch with Gemini (needs `GEMINI_API_KEY` in `.env.local`; model overridable with `GEMINI_IMAGE_MODEL`)

## Projects
- Single source of truth: `src/data/projects.ts` (UI + image pipeline).
- The project index (`ProjectIndex.tsx`) is the only place that shows the work and carries id `obra` (target of the nav, footer and hero links).
- Originals imported from the old site (https://www.andres-mata-caro.es/) live in `assets/originals/`; generated images go to `public/projects/<slug>/NN.jpg`.
- Generated JPEGs carry a comment `retouched`, `ai` or `local`; a higher-priority source replaces a lower one automatically (`--force` rebuilds all).
- Retouched images (made by the user) live in `assets/retouched/`; planning drawings have no retouched version on purpose.
- Images of kind `plan` are never sent to the AI (it would invent lines/labels). AI output must keep the real building geometry – review every result against its original.

## Deployment (Vercel)
- Project `andres-mata-caro` (team `carlos-projects-3203b073`), production URL https://andres-mata-caro.vercel.app. The GitHub repository is connected: every branch gets a preview and merging into `main` publishes to production.
- `middleware.ts` (Vercel Routing Middleware) can put the site behind HTTP Basic Auth: it only acts when the env var `SITE_PASSWORD` (with `SITE_USER`) exists in the Vercel project.
- `.vercelignore` excludes `assets/` (source images, ~100 MB) – the build only needs `public/`.
- Domain andres-mata-caro.es (registered at IONOS, MX records point to IONOS mail): https://www.andres-mata-caro.es/ is served by Vercel and public, without password (checked 4 December 2026). The old IONOS site is no longer online.
