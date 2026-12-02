"use client";
import { createContext, useContext, type ReactNode } from "react";
import * as content from "../content";
import type { Reference } from "../content";

export type Testimonial = (typeof content.testimonials)[number];
export type ClientLogo = (typeof content.clients)[number];
export type FaqItem = (typeof content.faq)[number];

export interface SiteData {
  company: typeof content.company & { address?: string };
  references: Reference[];
  testimonials: Testimonial[];
  clients: ClientLogo[];
  faq: FaqItem[];
}

const fallback: SiteData = {
  company: content.company,
  references: content.references,
  testimonials: content.testimonials,
  clients: content.clients,
  faq: content.faq,
};

const SiteContext = createContext<SiteData>(fallback);

/** Obsah spravovaný v administraci. Načítá ho server (src/lib/site-data.ts), sem jen předá hotová data. */
export function SiteProvider({ data, children }: { data: SiteData; children: ReactNode }) {
  return <SiteContext.Provider value={data}>{children}</SiteContext.Provider>;
}

export const useSite = () => useContext(SiteContext);
