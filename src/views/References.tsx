"use client";
import { SiteLayout } from "../components/Layout";
import { Container, Reveal, PageHero, ButtonLink, Squiggle } from "../components/ui";
import { ReferenceCard } from "../components/ReferenceCard";
import { useSite } from "../lib/site";

export default function ReferencesPage() {
  const { references } = useSite();
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Portfolio"
        title={<>Projekty, které <Squiggle>hoří</Squiggle></>}
        text="Weby, sítě a kampaně, které jsme navrhli a postavili. U ukázkových projektů je vidět, jak bychom to udělali pro vás."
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
              <h2 className="t-h3">První projekty právě vznikají</h2>
              <p className="mt-3 text-muted">Chcete, aby tu byl ten váš? Ozvěte se a domluvíme se.</p>
              <div className="mt-8"><ButtonLink to="/kontakt" variant="dark">Zapálit projekt</ButtonLink></div>
            </Reveal>
          )}
        </Container>
      </section>
    </SiteLayout>
  );
}
