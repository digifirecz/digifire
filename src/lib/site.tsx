import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { supabase, supabaseReady } from "./supabase";
import * as content from "../content";
import type { Reference } from "../content";

type Testimonial = (typeof content.testimonials)[number];
type ClientLogo = (typeof content.clients)[number];
type Faq = (typeof content.faq)[number];

export interface SiteData {
  company: typeof content.company & { address?: string };
  references: Reference[];
  testimonials: Testimonial[];
  clients: ClientLogo[];
  faq: Faq[];
}

const fallback: SiteData = {
  company: content.company,
  references: content.references,
  testimonials: content.testimonials,
  clients: content.clients,
  faq: content.faq,
};

const SiteContext = createContext<SiteData>(fallback);

async function load<T>(table: string): Promise<T[] | null> {
  if (!supabaseReady) return null;
  const { data, error } = await supabase.from(table).select("*").order("position", { ascending: true });
  if (error || !data || data.length === 0) return null; // bez připojení nebo prázdné → výchozí obsah
  return data as T[];
}

/** Načte obsah spravovaný v administraci. Co v databázi chybí, doplní výchozí obsah z content.ts. */
export function SiteProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<SiteData>(fallback);
  useEffect(() => {
    (async () => {
      const contactQuery = supabaseReady
        ? supabase.from("site_settings").select("data").eq("key", "contact").maybeSingle().then((r) => r.data?.data ?? {})
        : Promise.resolve({});
      const [references, testimonials, clients, faq, contact] = await Promise.all([
        load<Reference>("portfolio"),
        load<Testimonial>("testimonials"),
        load<ClientLogo>("client_logos"),
        load<Faq>("faq"),
        contactQuery,
      ]);
      const c = (contact || {}) as Record<string, string>;
      const pick = (v?: string) => (v && v.trim() ? v.trim() : undefined);
      setData({
        company: {
          ...content.company,
          email: pick(c.email) ?? content.company.email,
          phone: pick(c.phone) ?? content.company.phone,
          legal: pick(c.legal) ?? content.company.legal,
          address: pick(c.address) ?? content.company.address,
          area: pick(c.area) ?? content.company.area,
          social: {
            facebook: pick(c.facebook) ?? content.company.social.facebook,
            instagram: pick(c.instagram) ?? content.company.social.instagram,
            linkedin: pick(c.linkedin) ?? content.company.social.linkedin,
          },
        },
        references: (references ?? fallback.references).map((r) => ({ ...r, did: Array.isArray(r.did) ? r.did : [] })),
        testimonials: testimonials ?? fallback.testimonials,
        clients: clients ?? fallback.clients,
        faq: faq ?? fallback.faq,
      });
    })();
  }, []);
  return <SiteContext.Provider value={data}>{children}</SiteContext.Provider>;
}

export const useSite = () => useContext(SiteContext);
