import ContactPage from "../../../views/Contact";
import { pageMetadata } from "../../../seo";
import { content_faq_jsonld } from "./faq-jsonld";

export const metadata = pageMetadata("/kontakt");

export default async function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(await content_faq_jsonld()) }} />
      <ContactPage />
    </>
  );
}
