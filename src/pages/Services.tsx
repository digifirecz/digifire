import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowUpRight, Check } from "lucide-react";
import { SiteLayout } from "../components/Layout";
import { Container, Eyebrow, Reveal, PageHero, ButtonLink, Icon } from "../components/ui";
import { services, cases } from "../content";

const groups = [
  { name: "Strategie", text: "Kam jít, proč a s kým." },
  { name: "Experience", text: "Zážitky, které zákazníci milují." },
  { name: "Technologie", text: "Systémy, které drží byznys pohromadě." },
  { name: "Růst", text: "Marketing a CRM s měřitelným výsledkem." },
] as const;

export function ServicesPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Služby"
        title={<>Vše, co potřebujete pro <span className="text-fire">digitální růst</span>. Pod jednou střechou.</>}
        text="Dvanáct specializací, jeden tým a jedna odpovědnost. Můžete s námi začít u strategie, u jednoho konkrétního problému, nebo nám svěřit celý digitální ekosystém."
      />
      {groups.map((g) => (
        <section key={g.name} className="py-16 sm:py-20 border-b border-ink/10">
          <Container className="grid lg:grid-cols-[320px_1fr] gap-10">
            <Reveal>
              <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.03em]">{g.name}</h2>
              <p className="mt-3 text-muted">{g.text}</p>
            </Reveal>
            <div className="grid md:grid-cols-2 gap-4">
              {services.filter((s) => s.category === g.name).map((s, i) => (
                <Reveal key={s.slug} delay={i * 0.06}>
                  <Link to={`/sluzby/${s.slug}`} className="group flex flex-col h-full rounded-3xl bg-white border border-ink/10 p-8 hover:border-ember/50 hover:shadow-xl hover:shadow-ember/5 transition-all">
                    <div className="flex justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-ember/10 text-ember flex items-center justify-center"><Icon name={s.icon} /></div>
                      <ArrowUpRight className="w-5 h-5 text-ink/30 group-hover:text-ember" />
                    </div>
                    <h3 className="mt-8 text-2xl font-semibold tracking-tight">{s.title}</h3>
                    <p className="mt-3 text-muted leading-relaxed">{s.short}</p>
                    <ul className="mt-6 space-y-2 text-[15px]">
                      {s.deliverables.map((d) => (
                        <li key={d.title} className="flex gap-2"><Check className="w-4 h-4 mt-1 text-ember shrink-0" />{d.title}</li>
                      ))}
                    </ul>
                  </Link>
                </Reveal>
              ))}
            </div>
          </Container>
        </section>
      ))}
    </SiteLayout>
  );
}

export function ServiceDetailPage() {
  const { slug } = useParams();
  const idx = services.findIndex((s) => s.slug === slug);
  if (idx < 0) return <Navigate to="/sluzby" replace />;
  const s = services[idx];
  const next = services[(idx + 1) % services.length];
  const related = cases.filter((c) => c.services.includes(s.title));

  return (
    <SiteLayout>
      <PageHero eyebrow={`Služby · ${s.category}`} title={s.title} text={s.short}>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink to="/kontakt">Nezávazná konzultace</ButtonLink>
          <ButtonLink to="/sluzby" variant="outline">Všechny služby</ButtonLink>
        </div>
      </PageHero>

      <section className="py-20 sm:py-28">
        <Container className="grid lg:grid-cols-[1fr_1.4fr] gap-12">
          <Reveal>
            <div className="w-16 h-16 rounded-2xl bg-ink text-white flex items-center justify-center"><Icon name={s.icon} className="w-8 h-8" /></div>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="font-display text-2xl sm:text-3xl leading-[1.3] tracking-[-0.02em]">{s.intro}</p>
          </Reveal>
        </Container>
      </section>

      <section className="pb-20 sm:pb-28">
        <Container>
          <Reveal><Eyebrow>Co pro vás uděláme</Eyebrow></Reveal>
          <div className="mt-8 grid md:grid-cols-2 gap-px bg-ink/10 border border-ink/10 rounded-3xl overflow-hidden">
            {s.deliverables.map((d, i) => (
              <Reveal key={d.title} delay={i * 0.05} className="bg-paper p-8 sm:p-10">
                <div className="font-display text-ember font-bold">0{i + 1}</div>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight">{d.title}</h3>
                <p className="mt-3 text-muted leading-relaxed">{d.text}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-ink text-white py-20 sm:py-28">
        <Container className="grid lg:grid-cols-2 gap-16">
          <Reveal>
            <Eyebrow light>Přínosy</Eyebrow>
            <ul className="mt-8 space-y-6">
              {s.outcomes.map((o) => (
                <li key={o} className="flex gap-4 items-start text-2xl sm:text-3xl font-display font-semibold tracking-tight">
                  <span className="mt-2 w-6 h-6 rounded-full bg-ember flex items-center justify-center shrink-0"><Check className="w-4 h-4" /></span>{o}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.1}>
            <Eyebrow light>Technologie & metodiky</Eyebrow>
            <div className="mt-8 flex flex-wrap gap-3">
              {s.stack.map((t) => <span key={t} className="rounded-full border border-white/20 px-5 py-2.5 text-white/85">{t}</span>)}
            </div>
          </Reveal>
        </Container>
      </section>

      {related.length > 0 && (
        <section className="py-20 sm:py-28">
          <Container>
            <Reveal><Eyebrow>Související reference</Eyebrow></Reveal>
            <div className="mt-8 grid md:grid-cols-2 gap-6">
              {related.map((c) => (
                <Link key={c.slug} to="/reference" className="group rounded-3xl bg-white border border-ink/10 p-8 hover:border-ember/50 transition-colors">
                  <div className="text-sm text-muted">{c.client} · {c.industry}</div>
                  <h3 className="mt-2 text-2xl font-semibold tracking-tight group-hover:text-ember">{c.title}</h3>
                  <div className="mt-6 flex gap-10">
                    {c.metrics.map((m) => <div key={m.label}><div className="font-display text-3xl font-bold">{m.value}</div><div className="text-sm text-muted">{m.label}</div></div>)}
                  </div>
                </Link>
              ))}
            </div>
          </Container>
        </section>
      )}

      <section className={related.length ? "" : "pt-4"}>
        <Container>
          <Link to={`/sluzby/${next.slug}`} className="group flex items-center justify-between gap-6 border-y border-ink/10 py-10">
            <div>
              <div className="text-sm text-muted">Další služba</div>
              <div className="mt-1 text-3xl sm:text-5xl font-display font-bold tracking-[-0.03em] group-hover:text-ember transition-colors">{next.title}</div>
            </div>
            <ArrowUpRight className="w-10 h-10 shrink-0 text-ink/30 group-hover:text-ember" />
          </Link>
        </Container>
      </section>
    </SiteLayout>
  );
}
