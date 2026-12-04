import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudyPage } from "@/views/CaseStudy";
import { caseStudies, caseStudyBySlug } from "@/case-studies";
import { pathFor, locales, type Locale } from "@/i18n";

type Params = { params: Promise<{ lang: string; slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { lang, slug } = await params;
  const cs = caseStudyBySlug(slug);
  if (!cs) return {};
  const t = cs.text[lang as Locale];
  const url = `${pathFor(lang as Locale, "portfolio")}/${slug}`;
  return {
    title: { absolute: `${cs.name}: ${t.eyebrow} | LiftDigi` },
    description: t.lead,
    alternates: {
      canonical: url,
      languages: Object.fromEntries(locales.map((l) => [l === "cs" ? "cs-CZ" : "en", `${pathFor(l, "portfolio")}/${slug}`])),
    },
    openGraph: { title: `${cs.name}: ${t.title}`, description: t.lead, url, images: [{ url: cs.images.hero, width: 1600, height: 1000 }] },
  };
}

export default async function Page({ params }: Params) {
  const { slug } = await params;
  const cs = caseStudyBySlug(slug);
  if (!cs) notFound();
  return <CaseStudyPage cs={cs} />;
}
