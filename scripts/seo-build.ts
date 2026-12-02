// Po buildu: pro každou stránku vytvoří statické HTML se správným titulkem a popisem
// (pro Google, Facebook, LinkedIn… kteří nečekají na JavaScript) + sitemap.xml.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
import { pages, SITE } from "../src/seo.ts";

const dist = join(import.meta.dirname, "..", "dist");
const base = readFileSync(join(dist, "index.html"), "utf8");
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

function render(path: string) {
  const m = pages[path];
  const url = SITE + (path === "/" ? "/" : path);
  return base
    .replace(/<title>[^<]*<\/title>/, `<title>${esc(m.title)}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${esc(m.description)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${esc(m.title)}`)
    .replace(/(<meta property="og:description" content=")[^"]*/, `$1${esc(m.description)}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`);
}

for (const path of Object.keys(pages)) {
  if (path === "/") { writeFileSync(join(dist, "index.html"), render(path)); continue; }
  const dir = join(dist, path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "index.html"), render(path));
}

const today = new Date().toISOString().slice(0, 10);
const urls = Object.keys(pages).map((p) => `  <url><loc>${SITE}${p === "/" ? "/" : p}</loc><lastmod>${today}</lastmod><priority>${p === "/" ? "1.0" : p.split("/").length > 2 ? "0.7" : "0.8"}</priority></url>`);
writeFileSync(join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`);
console.log(`SEO: ${Object.keys(pages).length} stránek + sitemap.xml`);
