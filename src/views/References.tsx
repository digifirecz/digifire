"use client";
import { SiteLayout } from "../components/Layout";
import { Container, Reveal, PageHero, ButtonLink, Squiggle } from "../components/ui";
import { ReferenceCard } from "../components/ReferenceCard";
import { useSite, useI18n } from "../lib/site";

export default function ReferencesPage() {
  const { references } = useSite();
  const { t, path } = useI18n();
  return (
    <SiteLayout>
      <PageHero
        eyebrow={t.nav.portfolio}
        title={<>{t.home.refsTitle[0]}<Squiggle>{t.home.refsTitle[1]}</Squiggle></>}
        text={t.portfolio.text}
      />
      <section className="py-16 sm:py-24 bg-white">
        <Container>
          {references.length > 0 ? (
            <div className="grid md:grid-cols-2 gap-6">
              {references.map((r, i) => (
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
