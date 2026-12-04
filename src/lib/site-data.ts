import "server-only";
import * as content from "../content";
import { contents, type Locale } from "../i18n";
import type { Reference } from "../content";
import { encodePhone } from "./phone-code";
import type { SiteData, Testimonial, ClientLogo, FaqItem } from "./site";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/** Jak často se obsah z adminu propíše na web (v sekundách). */
const REVALIDATE = 60;

async function rest<T>(path: string): Promise<T | null> {
  if (!url || !key) return null;
  try {
    const r = await fetch(`${url}/rest/v1/${path}`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
      next: { revalidate: REVALIDATE, tags: ["site"] },
    });
    return r.ok ? ((await r.json()) as T) : null;
  } catch {
    return null; // databáze nedostupná → web běží s výchozím obsahem
  }
}

const list = async <T,>(table: string) => {
  const rows = await rest<T[]>(`${table}?select=*&order=position.asc`);
  return rows && rows.length > 0 ? rows : null;
};

/** Načte obsah webu z databáze (na serveru, s mezipamětí). Co chybí, doplní z content.ts. */
export async function getSiteData(locale: Locale = "cs"): Promise<SiteData> {
  const local = contents[locale];
  const [references, testimonials, clients, faq, settings] = await Promise.all([
    list<Reference>("portfolio"),
    list<Testimonial>("testimonials"),
    list<ClientLogo>("client_logos"),
    list<FaqItem>("faq"),
    rest<{ data: Record<string, string> }[]>("site_settings?select=data&key=eq.contact"),
  ]);
  const c = settings?.[0]?.data ?? {};
  const pick = (v?: string) => (v && v.trim() ? v.trim() : undefined);
  return {
    locale,
    company: {
      ...local.company,
      email: pick(c.email) ?? content.company.email,
      // zakódovaný, aby ho roboti nevytáhli z HTML (viz lib/phone-code.ts)
      phone: encodePhone(pick(c.phone) ?? content.company.phone),
      legal: pick(c.legal) ?? content.company.legal,
      address: pick(c.address) ?? content.company.address,
      // oblast působení je text → v angličtině vždy z content.en.ts
      area: locale === "cs" ? pick(c.area) ?? local.company.area : local.company.area,
      social: {
        facebook: pick(c.facebook) ?? content.company.social.facebook,
        instagram: pick(c.instagram) ?? content.company.social.instagram,
        youtube: pick(c.youtube) ?? content.company.social.youtube,
        linkedin: pick(c.linkedin) ?? content.company.social.linkedin,
      },
    },
    // Reference z databáze jsou česky; bez nich se bere obsah podle jazyka (content.ts / content.en.ts)
    references: (references ?? local.references).map((r) => ({ ...r, did: Array.isArray(r.did) ? r.did : [] })),
    testimonials: testimonials ?? content.testimonials,
    clients: clients ?? content.clients,
    // FAQ v administraci je česky → anglická verze bere překlad z content.en.ts
    faq: locale === "cs" ? faq ?? content.faq : local.faq,
  };
}
