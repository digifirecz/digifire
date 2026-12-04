"use client";
import { useState } from "react";
import { SiteLayout } from "../components/Layout";
import { Container, Reveal, PageHero, ButtonLink, Squiggle } from "../components/ui";
import { ReferenceCard } from "../components/ReferenceCard";
import { useSite, useI18n } from "../lib/site";
import { contents } from "../i18n";

export default function ReferencesPage() {
  const { references } = useSite();
  const { t, path, c } = useI18n();
  const [filter, setFilter] = useState<string | null>(null);
  // Služby, které se v projektech vyskytují (v pořadí jako na webu), s počtem projektů
  const csSlugs = contents.cs.services.map((s) => s.slug);
  const used = csSlugs
    .map((slug, i) => ({ slug, title: c.services[i]?.title ?? slug, count: references.filter((r) => r.services?.includes(slug)).length }))
    .filter((x) => x.count > 0);
  const shown = filter ? references.filter((r) => r.services?.includes(filter)) : references;
  const chip = (active: boolean) =>
    `inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold border transition-colors ${active ? "bg-ink text-white border-ink" : "bg-white text-ink/75 border-ink/15 hover:border-ink/40"}`;
  return (
    <SiteLayout>
      <PageHero
        eyebrow={t.nav.portfolio}
        title={<>{t.home.refsTitle[0]}<Squiggle>{t.home.refsTitle[1]}</Squiggle></>}
        text={t.portfolio.text}
      />
      <section className="py-16 sm:py-24 bg-white">
        <Container>
          {references.length > 0 && used.length > 0 && (
            <div role="group" aria-label={t.portfolio.filterLabel} className="mb-10 flex flex-wrap gap-2">
              <button type="button" onClick={() => setFilter(null)} aria-pressed={!filter} className={chip(!filter)}>
                {t.portfolio.all} <span className="opacity-60">{references.length}</span>
              </button>
              {used.map((u) => (
                <button key={u.slug} type="button" onClick={() => setFilter(u.slug)} aria-pressed={filter === u.slug} className={chip(filter === u.slug)}>
                  {u.title} <span className="opacity-60">{u.count}</span>
                </button>
              ))}
            </div>
          )}
          {references.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-6">
              {shown.map((r, i) => (
                <Reveal key={r.title} delay={(i % 2) * 0.08}><ReferenceCard r={r} /></Reveal>
              ))}
            </div>
          ) : (
            <Reveal className="rounded-[28px] bg-paper p-10 sm:p-14 text-center max-w-2xl mx-auto">
              <h2 className="t-h3">{t.portfolio.emptyTitle}</h2>
              <p className="mt-3 text-muted">{t.portfolio.emptyText}</p>
              <div className="mt-8"><ButtonLink to={path("contact")} variant="dark">{t.cta.ignite}</ButtonLink></div>
            </Reveal>
          )}
        </Container>
      </section>
    </SiteLayout>
  );
}
