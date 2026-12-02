import { SITE } from "../seo";
import { contents, pathFor, servicePath, type Locale } from "../i18n";
import { strings } from "../strings";

/** Strukturovaná data služby + drobečková navigace pro Google. */
export function serviceJsonLd(locale: Locale, slug: string) {
  const s = contents[locale].services.find((x) => x.slug === slug);
  if (!s) return null;
  const t = strings[locale].services;
  const url = `${SITE}${servicePath(locale, s.slug)}`;
  const home = pathFor(locale, "home");
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name: s.title,
      description: s.intro,
      serviceType: s.title,
      url,
      provider: { "@id": `${SITE}/#organization` },
      areaServed: { "@type": "Country", name: locale === "en" ? "Czech Republic" : "Česká republika" },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: t.breadcrumbHome, item: `${SITE}${home === "/" ? "/" : home}` },
        { "@type": "ListItem", position: 2, name: t.eyebrow, item: `${SITE}${pathFor(locale, "services")}` },
        { "@type": "ListItem", position: 3, name: s.title, item: url },
      ],
    },
  ];
}
