import { notFound } from "next/navigation";
import { RootDocument, rootMetadata } from "@/components/RootDocument";
import { SiteProvider } from "@/lib/site";
import { getSiteData } from "@/lib/site-data";
import { locales, type Locale } from "@/i18n";

export { viewport } from "@/components/RootDocument";

// Jedna kostra pro oba jazyky → přepnutí CZ/EN proběhne bez načtení celé stránky.
// Interně jsou stránky pod /cs/… a /en/…; veřejné adresy (/sluzby, /en/services…) mapuje next.config.ts.
export const dynamicParams = false;
export const generateStaticParams = () => locales.map((lang) => ({ lang }));

const asLocale = (lang: string): Locale => (locales.includes(lang as Locale) ? (lang as Locale) : "cs");

export async function generateMetadata({ params }: { params: Promise<{ lang: string }> }) {
  return rootMetadata(asLocale((await params).lang));
}

export default async function LangLayout({ children, params }: { children: React.ReactNode; params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!locales.includes(lang as Locale)) notFound();
  const locale = lang as Locale;
  const data = await getSiteData(locale);
  return (
    <RootDocument locale={locale}>
      <SiteProvider data={data}>{children}</SiteProvider>
    </RootDocument>
  );
}
