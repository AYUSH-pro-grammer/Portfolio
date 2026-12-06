// After `vite build`: write one HTML file per route with that page's title,
// description, canonical URL, social tags and JSON-LD already in <head>, then
// sitemap.xml and robots.txt. The page body is still rendered by React; this makes
// link previews and crawlers that don't run JavaScript see the right page.
//
// Vercel serves dist/about.html at /about and dist/blog/<slug>.html at
// /blog/<slug> (cleanUrls in vercel.json); anything else falls back to index.html.

import { build } from "vite";
import { mkdir, readFile, writeFile, rm } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";

const root = resolve(import.meta.dirname, "..");
const dist = join(root, "dist");
const ssrOut = join(root, "node_modules/.cache/seo-ssr");

await build({
  root,
  logLevel: "warn",
  build: {
    ssr: "src/seo/entry-ssr.ts",
    outDir: ssrOut,
    emptyOutDir: true,
    copyPublicDir: false,
    rollupOptions: { output: { entryFileNames: "entry-ssr.mjs" } },
  },
});

const { metaFor, allPaths, absolute, SITE, guides } = await import(
  pathToFileURL(join(ssrOut, "entry-ssr.mjs")).href
);

const esc = (s) =>
  String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

const headFor = (m) => {
  const url = absolute(m.path);
  const image = absolute(m.image);
  const tags = [
    `<title>${esc(m.title)}</title>`,
    `<meta name="description" content="${esc(m.description)}" />`,
    `<meta name="robots" content="${m.noindex ? "noindex, follow" : "index, follow, max-image-preview:large"}" />`,
    `<link rel="canonical" href="${esc(url)}" />`,
    `<meta property="og:type" content="${m.type}" />`,
    `<meta property="og:title" content="${esc(m.title)}" />`,
    `<meta property="og:description" content="${esc(m.description)}" />`,
    `<meta property="og:url" content="${esc(url)}" />`,
    `<meta property="og:image" content="${esc(image)}" />`,
    `<meta property="og:image:alt" content="${esc(m.imageAlt)}" />`,
    `<meta name="twitter:title" content="${esc(m.title)}" />`,
    `<meta name="twitter:description" content="${esc(m.description)}" />`,
    `<meta name="twitter:image" content="${esc(image)}" />`,
    `<meta name="twitter:image:alt" content="${esc(m.imageAlt)}" />`,
  ];
  if (m.jsonLd.length) {
    const json = JSON.stringify({ "@context": "https://schema.org", "@graph": m.jsonLd }).replace(/</g, "\\u003c");
    tags.push(`<script type="application/ld+json" id="seo-jsonld">${json}</script>`);
  }
  return tags.join("\n    ");
};

const template = await readFile(join(dist, "index.html"), "utf8");
const marker = /<!-- seo:start[\s\S]*?<!-- seo:end -->/;
if (!marker.test(template)) throw new Error("dist/index.html is missing the <!-- seo:start --> … <!-- seo:end --> block");

const fileFor = (path) => (path === "/" ? "index.html" : `${path.slice(1)}.html`);

const paths = allPaths();
const extra = ["/ProjectA"]; // reachable but not in the sitemap
for (const path of [...paths, ...extra]) {
  const meta = metaFor(path, guides);
  if (meta.noindex) throw new Error(`No page for ${path}`);
  const out = join(dist, fileFor(path));
  await mkdir(dirname(out), { recursive: true });
  await writeFile(out, template.replace(marker, headFor(meta)));
}

const today = new Date().toISOString().slice(0, 10);
const urls = paths.map((path) => {
  const meta = metaFor(path, guides);
  const article = meta.jsonLd.find((n) => n["@type"] === "BlogPosting");
  const lastmod = article?.dateModified ?? today;
  const priority = path === "/" ? "1.0" : path === "/blog" || path === "/projects" ? "0.9" : path.startsWith("/blog/") ? "0.8" : "0.5";
  return `  <url>\n    <loc>${esc(absolute(path))}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <priority>${priority}</priority>\n  </url>`;
});
await writeFile(
  join(dist, "sitemap.xml"),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`,
);
await writeFile(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);

await rm(ssrOut, { recursive: true, force: true });
console.log(`prerender: wrote ${paths.length + extra.length} pages, sitemap.xml (${paths.length} URLs) and robots.txt`);
