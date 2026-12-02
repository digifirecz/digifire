import { notFound } from "next/navigation";
import { ServiceDetailPage } from "@/views/Services";
import { pageMetadata } from "@/seo";
import { services } from "@/content";
import { serviceJsonLd } from "@/lib/service-jsonld";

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
  const jsonLd = serviceJsonLd("cs", slug);
  if (!jsonLd) notFound();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ServiceDetailPage slug={slug} />
    </>
  );
}
