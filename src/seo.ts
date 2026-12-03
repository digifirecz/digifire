import type { Metadata } from "next";
import { services } from "./content";
import { services as servicesEn } from "./content.en";
import { localeOf, translatePath } from "./i18n";

export const SITE = "https://www.liftdigi.cz";
const BRAND = "liftdigi";

const OG = {
  cs: { url: "/opengraph-image", width: 1200, height: 630, alt: "liftdigi — Posouváme digitální projekty výš" },
  en: { url: "/en/og-image.png", width: 1200, height: 630, alt: "liftdigi — Lifting digital projects higher" },
};

export interface PageMeta { title: string; description: string }

/** Titulky a popisy stránek pro Google a sdílení na sítích (česky i anglicky). */
export const pages: Record<string, PageMeta> = {
  "/": {
    title: `${BRAND} — Posouváme digitální projekty výš`,
    description: "Digitální agentura z Brna. Weby a e-shopy, aplikace, sociální sítě, online reklama, design i reporty z dat. Na míru, s měřitelnými výsledky, po celé ČR.",
  },
  "/sluzby": {
    title: `Služby — weby, aplikace, marketing a design | ${BRAND}`,
    description: "Weby a e-shopy, aplikace na míru, modernizace starých webů, API a AI automatizace, sociální sítě, online marketing, design, reporty a správa. Vybereme, co vám pomůže nejvíc.",
  },
  "/portfolio": {
    title: `Portfolio a reference | ${BRAND}`,
    description: "Ukázky projektů a reference klientů: weby, e-shopy, aplikace, kampaně a design od liftdigi.",
  },
  "/kontakt": {
    title: `Kontakt — nezávazná konzultace zdarma | ${BRAND}`,
    description: "Napište nám pár vět o projektu. Ozveme se do 24 hodin a navrhneme řešení na míru. Brno a online po celé ČR.",
  },
  "/ochrana-osobnich-udaju": {
    title: `Ochrana osobních údajů | ${BRAND}`,
    description: "Jak liftdigi zpracovává osobní údaje z kontaktního formuláře.",
  },
  ...Object.fromEntries(services.map((s) => [`/sluzby/${s.slug}`, {
    title: `${s.title} | ${BRAND}`,
    description: s.short.length > 120 ? s.short : `${s.short} Na míru vašemu podnikání, s měřitelnými výsledky.`,
  }])),

  "/en": {
    title: `${BRAND} — Lifting digital projects higher`,
    description: "Digital agency from Brno, Czech Republic. Websites and e-shops, apps, social media, online advertising, design and data reporting. Tailored, with measurable results.",
  },
  "/en/services": {
    title: `Services — websites, apps, marketing and design | ${BRAND}`,
    description: "Websites and e-shops, custom apps, modernization of legacy sites, API and AI automation, social media, online marketing, design, reporting and maintenance. We'll choose what helps you most.",
  },
  "/en/portfolio": {
    title: `Portfolio and references | ${BRAND}`,
    description: "Project showcases and client references: websites, e-shops, apps, campaigns and design by liftdigi.",
  },
  "/en/contact": {
    title: `Contact — free initial consultation | ${BRAND}`,
    description: "Tell us a few lines about your project. We'll reply within 24 hours and propose a tailored solution. Brno and online across the Czech Republic.",
  },
  "/en/privacy": {
    title: `Privacy policy | ${BRAND}`,
    description: "How liftdigi processes personal data from the contact form.",
  },
  ...Object.fromEntries(servicesEn.map((s) => [`/en/services/${s.slug}`, {
    title: `${s.title} | ${BRAND}`,
    description: s.short.length > 120 ? s.short : `${s.short} Tailored to your business, with measurable results.`,
  }])),
};

/** Odkazy na obě jazykové verze stránky (hreflang). */
export function languageAlternates(path: string) {
  return { cs: translatePath(path, "cs"), en: translatePath(path, "en"), "x-default": translatePath(path, "cs") };
}

/** Metadata stránky pro Next.js: titulek, popis, kanonická adresa, jazykové verze a náhled pro sdílení. */
export function pageMetadata(path: string): Metadata {
  const m = pages[path];
  const locale = localeOf(path);
  const og = OG[locale];
  return {
    title: { absolute: m.title },
    description: m.description,
    alternates: { canonical: path, languages: languageAlternates(path) },
    // Celý blok openGraph se u stránky přepisuje → opakujeme i společné hodnoty a obrázek.
    openGraph: {
      type: "website", siteName: BRAND, locale: locale === "en" ? "en_US" : "cs_CZ",
      alternateLocale: locale === "en" ? "cs_CZ" : "en_US",
      title: m.title, description: m.description, url: path, images: [og],
    },
    twitter: { card: "summary_large_image", title: m.title, description: m.description, images: [og.url] },
  };
}
