import type { MetadataRoute } from "next";
import { pages, SITE } from "../seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return Object.keys(pages).map((path) => ({
    url: `${SITE}${path === "/" ? "/" : path}`,
    lastModified: now,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path.startsWith("/sluzby/") ? 0.7 : 0.8,
  }));
}
