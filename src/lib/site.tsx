"use client";
import { createContext, useContext, type ReactNode } from "react";
import * as content from "../content";
import type { Reference } from "../content";
import { contents, pathFor, servicePath, type Locale, type PageKey } from "../i18n";
import { strings } from "../strings";

export type Testimonial = (typeof content.testimonials)[number];
export type ClientLogo = (typeof content.clients)[number];
export type FaqItem = (typeof content.faq)[number];

export interface SiteData {
  locale: Locale;
  company: typeof content.company & { address?: string };
  references: Reference[];
  testimonials: Testimonial[];
  clients: ClientLogo[];
  faq: FaqItem[];
}

export const fallbackData = (locale: Locale = "cs"): SiteData => ({
  locale,
  company: contents[locale].company,
  references: content.references,
  testimonials: content.testimonials,
  clients: content.clients,
  faq: contents[locale].faq,
});

const SiteContext = createContext<SiteData>(fallbackData());

/** Obsah spravovaný v administraci. Načítá ho server (src/lib/site-data.ts), sem jen předá hotová data. */
export function SiteProvider({ data, children }: { data: SiteData; children: ReactNode }) {
  return <SiteContext.Provider value={data}>{children}</SiteContext.Provider>;
}

export const useSite = () => useContext(SiteContext);

/** Jazyk stránky: obsah (c), texty rozhraní (t) a adresy stránek ve stejném jazyce. */
export function useI18n() {
  const { locale } = useContext(SiteContext);
  return {
    locale,
    c: contents[locale],
    t: strings[locale],
    path: (key: PageKey) => pathFor(locale, key),
    servicePath: (slug: string) => servicePath(locale, slug),
  };
}
