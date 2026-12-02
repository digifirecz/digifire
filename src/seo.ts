import { services } from "./content.ts";

export const SITE = "https://www.digifire.cz";
const BRAND = "digifire";

export interface PageMeta { title: string; description: string; noindex?: boolean }

/** Titulky a popisy pro Google a sdílení. Používá je web (useSeo) i build (statické HTML pro roboty). */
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

export const notFound: PageMeta = { title: `Stránka nenalezena | ${BRAND}`, description: pages["/"].description, noindex: true };
