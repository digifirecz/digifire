import ContactPage from "@/views/Contact";
import { pageMetadata } from "@/seo";
import { faqJsonLd } from "@/lib/faq-jsonld";
import { pathFor, type Locale } from "@/i18n";

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return pageMetadata(pathFor((await params).lang as Locale, "contact"));
}

export default async function Page({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Locale;
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(await faqJsonLd(lang)) }} />
      <ContactPage />
    </>
  );
}
