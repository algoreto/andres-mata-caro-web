// Runs after `vite build` and `vite build --ssr`: writes the rendered page into dist/index.html,
// plus the structured data (schema.org JSON-LD) and the sitemap. The browser still renders the
// page from scratch (src/main.tsx clears #root first), so this only changes what non-JS readers see.
import { readFile, writeFile } from "node:fs/promises";
import { pathToFileURL } from "node:url";
import { resolve } from "node:path";

const SITE = "https://www.andres-mata-caro.es";

// The components read the window size and media queries while rendering: render as a desktop.
const WIDTH = 1440;
const matchMedia = (query) => {
  const min = query.match(/min-width:\s*(\d+)/);
  const max = query.match(/max-width:\s*(\d+)/);
  const matches = min ? WIDTH >= +min[1] : max ? WIDTH <= +max[1] : /hover:\s*hover|pointer:\s*fine/.test(query);
  return { matches, media: query, addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {} };
};
globalThis.window = { matchMedia, innerWidth: WIDTH, innerHeight: 900, devicePixelRatio: 1, addEventListener() {}, removeEventListener() {} };
globalThis.document = { documentElement: { clientWidth: WIDTH, style: {} }, getElementById: () => null };

const { render, projects } = await import(pathToFileURL(resolve("dist-ssr/entry-server.js")).href);
const html = render();
if (!html.includes("Arquitectura que nace del lugar")) throw new Error("prerender: the rendered page has no hero text");

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": `${SITE}/#estudio`,
      name: "Andrés Mata Caro · Arquitectura y urbanismo",
      description:
        "Estudio de arquitectura y urbanismo en Granada desde 1993: edificación, rehabilitación, urbanismo, asesoramiento y dirección de obra.",
      url: `${SITE}/`,
      image: `${SITE}/andres.jpg`,
      logo: `${SITE}/favicon.svg`,
      telephone: ["+34 958 52 19 55", "+34 616 47 94 46"],
      email: "andresmata@coagranada.org",
      foundingDate: "1993",
      founder: { "@type": "Person", name: "Andrés Carlos Mata Caro", jobTitle: "Arquitecto" },
      address: {
        "@type": "PostalAddress",
        streetAddress: "Calle Buensuceso 1, 3º A",
        postalCode: "18002",
        addressLocality: "Granada",
        addressRegion: "Granada",
        addressCountry: "ES",
      },
      areaServed: { "@type": "AdministrativeArea", name: "Provincia de Granada" },
      knowsAbout: ["Arquitectura", "Urbanismo", "Rehabilitación", "Vivienda unifamiliar", "Dirección de obra", "Legalizaciones y AFO"],
    },
    {
      "@type": "ItemList",
      name: "Obra del estudio",
      numberOfItems: projects.length,
      itemListElement: projects.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        item: {
          "@type": "CreativeWork",
          name: p.title,
          description: p.description,
          genre: `${p.category} · ${p.subcategory}`,
          locationCreated: { "@type": "Place", name: p.location },
          image: p.images[0] ? `${SITE}/projects/${p.images[0].file}` : undefined,
          creator: { "@id": `${SITE}/#estudio` },
        },
      })),
    },
  ],
};
const ldTag = `<script type="application/ld+json">${JSON.stringify(jsonLd).replace(/</g, "\\u003c")}</script>`;

const index = await readFile("dist/index.html", "utf8");
if (!index.includes('<div id="root"></div>')) throw new Error("prerender: dist/index.html has no empty #root");
await writeFile(
  "dist/index.html",
  index.replace("</head>", `  ${ldTag}\n  </head>`).replace('<div id="root"></div>', `<div id="root" data-prerendered>${html}</div>`),
);

const today = new Date().toISOString().slice(0, 10);
await writeFile(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n  <url><loc>${SITE}/</loc><lastmod>${today}</lastmod></url>\n</urlset>\n`,
);
console.log(`prerender: ${html.length} characters of HTML, ${projects.length} projects in the JSON-LD`);
