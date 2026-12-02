import { notFound } from "next/navigation";
import { ServiceDetailPage } from "../../../../views/Services";
import { pageMetadata, SITE } from "../../../../seo";
import { services } from "../../../../content";

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return pageMetadata(`/sluzby/${slug}`);
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find((x) => x.slug === slug);
  if (!s) notFound();
  // Strukturovaná data služby + drobečková navigace pro Google
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.title,
      description: s.intro,
      serviceType: s.title,
      url: `${SITE}/sluzby/${s.slug}`,
      provider: { "@id": `${SITE}/#organization` },
      areaServed: { "@type": "Country", name: "Česká republika" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Úvod", item: `${SITE}/` },
        { "@type": "ListItem", position: 2, name: "Co děláme", item: `${SITE}/sluzby` },
        { "@type": "ListItem", position: 3, name: s.title, item: `${SITE}/sluzby/${s.slug}` },
      ],
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServiceDetailPage slug={slug} />
    </>
  );
}
