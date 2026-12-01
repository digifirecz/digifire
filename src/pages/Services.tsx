import { Link, Navigate, useParams } from "react-router-dom";
import { ArrowRight, Check } from "lucide-react";
import { SiteLayout } from "../components/Layout";
import { ServiceCard } from "../components/ServiceCard";
import { Container, Eyebrow, Reveal, PageHero, ButtonLink, Icon, Photo, Squiggle } from "../components/ui";
import { services } from "../content";

export function ServicesPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Co děláme"
        title={<>Co všechno umíme <Squiggle>zapálit</Squiggle></>}
        text="Každé řešení stavíme na míru. Společně vybereme, co vám pomůže nejvíc: jednu službu, nebo celý digitál."
      />
      <section className="py-16 sm:py-24 bg-white">
        <Container className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map((s, i) => (
            <Reveal key={s.slug} delay={(i % 4) * 0.06}><ServiceCard s={s} details /></Reveal>
          ))}
        </Container>
      </section>
    </SiteLayout>
  );
}

export function ServiceDetailPage() {
  const { slug } = useParams();
  const idx = services.findIndex((s) => s.slug === slug);
  if (idx < 0) return <Navigate to="/sluzby" replace />;
  const s = services[idx];
  // ostatní služby v pořadí od té následující
  const others = [...services.slice(idx + 1), ...services.slice(0, idx)];

  return (
    <SiteLayout>
      <PageHero eyebrow="Co děláme" title={s.title} text={s.short}>
        <div className="mt-10 flex flex-wrap gap-4">
          <ButtonLink to="/kontakt" variant="fire">Nezávazně poptat</ButtonLink>
          <ButtonLink to="/sluzby" variant="outline">Všechno, co děláme</ButtonLink>
        </div>
      </PageHero>

      <section className="py-16 sm:py-24">
        <Container className="grid lg:grid-cols-[1fr_1.2fr] gap-12 items-start">
          <Reveal>
            <Photo
              src={s.image} alt={s.title} className="w-full aspect-[16/10] lg:aspect-[4/5] rounded-3xl"
              fallback={<div className="w-full aspect-[16/10] lg:aspect-[4/5] rounded-3xl bg-sand text-ember flex items-center justify-center"><Icon name={s.icon} className="w-16 h-16 lg:w-24 lg:h-24" /></div>}
            />
          </Reveal>
          <div>
            <Reveal><p className="t-statement">{s.intro}</p></Reveal>
            <div className="mt-12 space-y-8">
              {s.deliverables.map((d, i) => (
                <Reveal key={d.title} delay={i * 0.05} className="grid grid-cols-[48px_1fr] gap-4 pt-6 border-t border-ink/10">
                  <span className="t-step">0{i + 1}</span>
                  <div>
                    <h3 className="t-h4">{d.title}</h3>
                    <p className="mt-1 text-muted leading-relaxed">{d.text}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24 bg-white border-y border-ink/10">
        <Container className="grid md:grid-cols-2 gap-5">
          <Reveal className="rounded-3xl bg-paper p-8 sm:p-10">
            <Eyebrow>Výsledek</Eyebrow>
            <ul className="mt-6 space-y-4">
              {s.outcomes.map((o) => (
                <li key={o} className="flex gap-3 items-start t-h4">
                  <span className="mt-1.5 w-5 h-5 rounded-full bg-ember text-white flex items-center justify-center shrink-0"><Check className="w-3.5 h-3.5" /></span>{o}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={0.08} className="rounded-3xl bg-paper p-8 sm:p-10">
            <Eyebrow>Nástroje a platformy</Eyebrow>
            <div className="mt-6 flex flex-wrap gap-2">
              {s.stack.map((t) => <span key={t} className="rounded-full bg-white border border-ink/10 px-4 py-2 font-medium">{t}</span>)}
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <h2 className="t-h3">Další služby</h2>
          <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {others.map((o) => (
              <Link key={o.slug} to={`/sluzby/${o.slug}`} className="group flex lg:flex-col gap-4 lg:gap-0 rounded-2xl bg-white border border-ink/10 p-5 hover:border-ink/30 transition-colors">
                <span className="w-10 h-10 shrink-0 rounded-xl bg-ember/10 text-ember flex items-center justify-center"><Icon name={o.icon} className="w-5 h-5" /></span>
                <span className="flex flex-col lg:mt-4">
                  <span className="font-display font-bold leading-tight">{o.title}</span>
                  <span className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-ember">Zjistit více <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" /></span>
                </span>
              </Link>
            ))}
          </div>
        </Container>
      </section>
    </SiteLayout>
  );
}
