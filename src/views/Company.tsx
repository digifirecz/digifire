"use client";
import { SiteLayout } from "../components/Layout";
import { Container, Eyebrow, Reveal, PageHero, ButtonLink, Squiggle, Note } from "../components/ui";
import { Jiskra } from "../components/Jiskra";
import { LogoMark } from "../components/Logo";
import { values } from "../content";
import { useSite } from "../lib/site";

export function AboutPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="O nás"
        title={<>Rozjíždíme digitál firmám, které chtějí <Squiggle>růst</Squiggle>.</>}
        text={`Digitální agentura z Brna. Weby, sítě, reklama, design i data pro firmy z celé ČR.`}
      />

      <section className="py-16 sm:py-24">
        <Container className="grid lg:grid-cols-[1fr_1.3fr] gap-14 items-center">
          <Reveal className="relative">
            <div className="rounded-[28px] bg-sand aspect-[4/5] flex items-center justify-center">
              <Jiskra mood="wave" className="w-2/3" />
            </div>
            <Note className="absolute -bottom-5 right-6 rotate-2 text-3xl">zapálíme to 🔥</Note>
          </Reveal>
          <div className="space-y-6 text-lg text-muted leading-relaxed">
            <Reveal><p className="font-display text-2xl sm:text-3xl text-ink leading-snug tracking-[-0.02em]">Proč „digifire“? Protože chceme, aby váš projekt hořel. V dobrém slova smyslu.</p></Reveal>
            <Reveal><p>Mnoho firem má skvělý produkt, ale zastaralý web, spící sítě a reklamu, která nic nepřináší. Chybí jiskra a někdo, kdo to dá dohromady.</p></Reveal>
            <Reveal><p>To je naše práce. Místo grafika, programátora, marketéra a tiskárny máte jeden kontakt, který vše zařídí a ohlídá.</p></Reveal>
            <Reveal><ButtonLink to="/kontakt" variant="dark">Pojďme to probrat</ButtonLink></Reveal>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24 bg-white border-y border-ink/10">
        <Container>
          <Reveal>
            <Eyebrow>Na čem nám záleží</Eyebrow>
            <h2 className="mt-4 font-display font-bold tracking-[-0.04em] text-[clamp(2.2rem,5vw,4rem)] leading-[1]">Jak s námi spolupráce vypadá</h2>
          </Reveal>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.05} className="rounded-3xl bg-paper p-7">
                <div className="font-display font-bold text-ember">0{i + 1}</div>
                <h3 className="mt-5 font-display text-xl font-bold">{v.title}</h3>
                <p className="mt-2 text-muted leading-relaxed">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container className="grid lg:grid-cols-[1fr_1.3fr] gap-12">
          <Reveal>
            <Eyebrow>Příběh loga</Eyebrow>
            <div className="mt-6 w-40 h-40 rounded-3xl bg-ink flex items-center justify-center"><LogoMark className="w-28 h-28" /></div>
          </Reveal>
          <Reveal delay={0.08} className="text-lg text-muted leading-relaxed space-y-5">
            <p className="font-display text-2xl text-ink leading-snug tracking-[-0.02em]">Šipka, kterou zezadu pohání plamen.</p>
            <p>Plamen nehoří na špičce, ale vzadu, a tlačí šipku vzhůru. My jsme palivo, růst patří vám.</p>
          </Reveal>
        </Container>
      </section>

    </SiteLayout>
  );
}

export function NotFoundPage() {
  return (
    <SiteLayout cta={false}>
      <PageHero eyebrow="Chyba 404" title="Tady nic nehoří." text="Stránka, kterou hledáte, neexistuje nebo se přesunula.">
        <div className="mt-10 flex flex-wrap gap-3">
          <ButtonLink to="/" variant="fire">Zpět na úvod</ButtonLink>
          <ButtonLink to="/sluzby" variant="outline">Co děláme</ButtonLink>
        </div>
      </PageHero>
    </SiteLayout>
  );
}

export function PrivacyPage() {
  const { company } = useSite();
  return (
    <SiteLayout cta={false}>
      <PageHero eyebrow="Právní informace" title="Ochrana osobních údajů" />
      <section className="py-16">
        <Container className="max-w-3xl space-y-5 text-muted leading-relaxed">
          <p>Správcem osobních údajů je {company.legal}. Údaje z kontaktního formuláře (jméno, e-mail, telefon, společnost a zpráva) zpracováváme výhradně za účelem odpovědi na vaši poptávku, na základě oprávněného zájmu a po dobu nezbytně nutnou, nejdéle 24 měsíců.</p>
          <p>Údaje nepředáváme třetím stranám s výjimkou poskytovatelů technické infrastruktury (hosting, databáze), kteří je zpracovávají na základě smlouvy.</p>
          <p>Máte právo na přístup, opravu, výmaz, omezení zpracování a vznést námitku. Napište nám na <a className="text-ember underline" href={`mailto:${company.email}`}>{company.email}</a>. Máte také právo podat stížnost u Úřadu pro ochranu osobních údajů.</p>
          <p className="text-sm">Tento text je vzorový. Před spuštěním ho nechte zkontrolovat.</p>
        </Container>
      </section>
    </SiteLayout>
  );
}
