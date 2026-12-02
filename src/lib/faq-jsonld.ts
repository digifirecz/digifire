import { getSiteData } from "./site-data";
import type { Locale } from "../i18n";

/** Časté otázky jako strukturovaná data (Google je může zobrazit přímo ve výsledcích). */
export async function faqJsonLd(locale: Locale) {
  const { faq } = await getSiteData(locale);
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
