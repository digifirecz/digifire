import { notFound } from "next/navigation";
import { ServiceDetailPage } from "@/views/Services";
import { pageMetadata } from "@/seo";
import { contents, servicePath, type Locale } from "@/i18n";
import { serviceJsonLd } from "@/lib/service-jsonld";

type Params = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;

// Každý jazyk má vlastní adresy služeb (weby-a-e-shopy × websites-and-e-shops).
export function generateStaticParams({ params }: { params: { lang: string } }) {
  return contents[params.lang as Locale].services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Params) {
  const { lang, slug } = await params;
  return pageMetadata(servicePath(lang as Locale, slug));
}

export default async function Page({ params }: Params) {
  const { lang, slug } = await params;
  const jsonLd = serviceJsonLd(lang as Locale, slug);
  if (!jsonLd) notFound();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServiceDetailPage slug={slug} />
    </>
  );
}
