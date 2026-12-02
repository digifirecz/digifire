import { getSiteData } from "../../../lib/site-data";

/** Časté otázky jako strukturovaná data (Google je může zobrazit přímo ve výsledcích). */
export async function content_faq_jsonld() {
  const { faq } = await getSiteData();
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };
}
