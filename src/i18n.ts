import { caseStudies } from "./case-studies";
// Jazykové verze webu: čeština na kořeni (/…), angličtina pod /en/… s vlastními adresami.
import * as cs from "./content";
import * as en from "./content.en";

export type Locale = "cs" | "en";
export const locales: Locale[] = ["cs", "en"];

/** Obsah webu podle jazyka (služby, kroky, FAQ…). */
export const contents = { cs, en } as const;

export type PageKey = "home" | "services" | "portfolio" | "contact" | "privacy";

const PATHS: Record<PageKey, Record<Locale, string>> = {
  home: { cs: "/", en: "/en" },
  services: { cs: "/sluzby", en: "/en/services" },
  portfolio: { cs: "/portfolio", en: "/en/portfolio" },
  contact: { cs: "/kontakt", en: "/en/contact" },
  privacy: { cs: "/ochrana-osobnich-udaju", en: "/en/privacy" },
};

/** Adresa služby v obou jazycích — pořadí služeb je v content.ts i content.en.ts stejné. */
const SERVICE_SLUGS = cs.services.map((s, i) => ({ cs: s.slug, en: en.services[i].slug }));

export const pathFor = (locale: Locale, key: PageKey) => PATHS[key][locale];
export const servicePath = (locale: Locale, slug: string) => `${PATHS.services[locale]}/${slug}`;

export const localeOf = (pathname: string): Locale => (pathname === "/en" || pathname.startsWith("/en/") ? "en" : "cs");

/** Stejná stránka v druhém jazyce (pro přepínač CZ/EN a hreflang). */
export function translatePath(pathname: string, to: Locale): string {
  const from = localeOf(pathname);
  const clean = pathname.replace(/\/$/, "") || "/";
  if (from === to) return clean;
  for (const key of Object.keys(PATHS) as PageKey[]) {
    if (PATHS[key][from] === clean) return PATHS[key][to];
  }
  // Případová studie: stejný slug v obou jazycích (/portfolio/x ↔ /en/portfolio/x)
  const pf = `${PATHS.portfolio[from]}/`;
  if (clean.startsWith(pf)) return `${PATHS.portfolio[to]}/${clean.slice(pf.length)}`;
  const prefix = `${PATHS.services[from]}/`;
  if (clean.startsWith(prefix)) {
    const slug = clean.slice(prefix.length);
    const match = SERVICE_SLUGS.find((s) => s[from] === slug);
    if (match) return servicePath(to, match[to]);
  }
  return PATHS.home[to];
}

/** Všechny veřejné stránky v daném jazyce (pro sitemapu). */
export function allPaths(locale: Locale): string[] {
  return [
    ...(Object.keys(PATHS) as PageKey[]).map((k) => PATHS[k][locale]),
    ...contents[locale].services.map((s) => servicePath(locale, s.slug)),
    ...caseStudies.map((c) => `${PATHS.portfolio[locale]}/${c.slug}`),
  ];
}
