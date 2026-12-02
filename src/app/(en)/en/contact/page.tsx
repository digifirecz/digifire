import ContactPage from "@/views/Contact";
import { pageMetadata } from "@/seo";
import { faqJsonLd } from "@/lib/faq-jsonld";

export const metadata = pageMetadata("/en/contact");

export default async function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(await faqJsonLd("en")) }} />
      <ContactPage />
    </>
  );
}
