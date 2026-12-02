import type { MetadataRoute } from "next";
import { SITE } from "@/seo";
import { allPaths, translatePath } from "@/i18n";

/** Mapa webu pro Google: každá stránka česky i anglicky, s odkazem na druhou jazykovou verzi. */
export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const abs = (p: string) => `${SITE}${p === "/" ? "/" : p}`;
  return [...allPaths("cs"), ...allPaths("en")].map((path) => {
    const isHome = path === "/" || path === "/en";
    return {
      url: abs(path),
      lastModified: now,
      changeFrequency: isHome ? "weekly" : "monthly",
      priority: path === "/" ? 1 : isHome ? 0.9 : /\/(sluzby|services)\//.test(path) ? 0.7 : 0.8,
      alternates: { languages: { cs: abs(translatePath(path, "cs")), en: abs(translatePath(path, "en")) } },
    };
  });
}
