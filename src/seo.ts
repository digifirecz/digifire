import type { Metadata } from "next";
import { services } from "./content";

export const SITE = "https://www.digifire.cz";
const BRAND = "digifire";

const OG_IMAGE = { url: "/opengraph-image", width: 1200, height: 630, alt: "digifire — Zapalujeme digitální projekty" };

export interface PageMeta { title: string; description: string }

/** Titulky a popisy stránek pro Google a sdílení na sítích. */
export const pages: Record<string, PageMeta> = {
  "/": {
    title: `${BRAND} — Zapalujeme digitální projekty`,
    description: "Digitální agentura z Brna. Weby a e-shopy, aplikace, sociální sítě, online reklama, design i reporty z dat. Na míru, s měřitelnými výsledky, po celé ČR.",
  },
  "/sluzby": {
    title: `Služby — weby, aplikace, marketing a design | ${BRAND}`,
    description: "Weby a e-shopy, aplikace na míru, API a AI automatizace, sociální sítě, online marketing, design, reporty a správa. Vybereme, co vám pomůže nejvíc.",
  },
  "/portfolio": {
    title: `Portfolio a reference | ${BRAND}`,
    description: "Ukázky projektů a reference klientů: weby, e-shopy, aplikace, kampaně a design od digifire.",
  },
  "/kontakt": {
    title: `Kontakt — nezávazná konzultace zdarma | ${BRAND}`,
    description: "Napište nám pár vět o projektu. Ozveme se do 24 hodin a navrhneme řešení na míru. Brno a online po celé ČR.",
  },
  "/ochrana-osobnich-udaju": {
    title: `Ochrana osobních údajů | ${BRAND}`,
    description: "Jak digifire zpracovává osobní údaje z kontaktního formuláře.",
  },
  ...Object.fromEntries(services.map((s) => [`/sluzby/${s.slug}`, {
    title: `${s.title} | ${BRAND}`,
    description: s.short.length > 120 ? s.short : `${s.short} Na míru vašemu podnikání, s měřitelnými výsledky.`,
  }])),
};

/** Metadata stránky pro Next.js: titulek, popis, kanonická adresa a náhled pro sdílení. */
export function pageMetadata(path: string): Metadata {
  const m = pages[path];
  return {
    title: { absolute: m.title },
    description: m.description,
    alternates: { canonical: path },
    // Celý blok openGraph se u stránky přepisuje → opakujeme i společné hodnoty a obrázek.
    openGraph: { type: "website", siteName: "digifire", locale: "cs_CZ", title: m.title, description: m.description, url: path, images: [OG_IMAGE] },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: [OG_IMAGE.url] },
  };
}
