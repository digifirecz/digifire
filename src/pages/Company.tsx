import { Check, MapPin, Heart, Laptop, GraduationCap, Plane, Coffee, Clock } from "lucide-react";
import { SiteLayout } from "../components/Layout";
import { Container, Eyebrow, Reveal, PageHero, ButtonLink, Icon } from "../components/ui";
import { industries, cases, stats, values, company, process } from "../content";

export function IndustriesPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Odvětví"
        title={<>Rozumíme vašemu <span className="text-fire">byznysu</span>, nejen technologiím.</>}
        text="Každé odvětví má svá pravidla, regulace a zákaznická očekávání. Naše týmy je znají z desítek projektů — a proto dodávají rychleji a s menším rizikem."
      />
      <section className="py-20 sm:py-28">
        <Container className="grid md:grid-cols-2 gap-6">
          {industries.map((ind, i) => (
            <Reveal key={ind.title} delay={(i % 2) * 0.08} className="rounded-3xl bg-white border border-ink/10 p-8 sm:p-12">
              <div className="w-14 h-14 rounded-2xl bg-ink text-ember flex items-center justify-center"><Icon name={ind.icon} className="w-7 h-7" /></div>
              <h2 className="mt-10 text-3xl font-bold tracking-[-0.03em]">{ind.title}</h2>
              <p className="mt-4 text-muted text-lg leading-relaxed">{ind.text}</p>
              <div className="mt-8 flex flex-wrap gap-2">
                {ind.points.map((p) => <span key={p} className="rounded-full bg-sand px-4 py-2 text-sm font-medium">{p}</span>)}
              </div>
            </Reveal>
          ))}
        </Container>
      </section>
    </SiteLayout>
  );
}

export function CasesPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Reference"
        title={<>Projekty, na které jsme <span className="text-fire">hrdí</span>.</>}
        text="Výběr z projektů, které jsme dodali. Mnoho našich klientů si nepřeje být jmenováno — rádi vám reference představíme osobně a propojíme vás s nimi."
      />
      <section className="py-20 sm:py-28">
        <Container className="space-y-20">
          {cases.map((c, i) => (
            <Reveal key={c.slug} className={`grid lg:grid-cols-2 gap-10 items-center ${i % 2 ? "lg:[&>*:first-child]:order-2" : ""}`}>
              <div className={`relative aspect-[4/3] rounded-3xl bg-gradient-to-br ${c.color} overflow-hidden p-8 sm:p-10 flex flex-col justify-between text-white`}>
                <div className="absolute inset-0 bg-grid" />
                <span className="relative self-start rounded-full bg-white/15 backdrop-blur px-3 py-1 text-sm">{c.industry}</span>
                <div className="relative grid grid-cols-2 gap-6">
                  {c.metrics.map((m) => (
                    <div key={m.label}>
                      <div className="font-display text-5xl sm:text-7xl font-bold tracking-tight">{m.value}</div>
                      <div className="text-white/80 mt-1">{m.label}</div>
                    </div>
                  ))}
                </div>
              </div>
              <div>
                <div className="text-muted">{c.client}</div>
                <h2 className="mt-2 text-3xl sm:text-5xl font-bold tracking-[-0.035em] leading-[1.05]">{c.title}</h2>
                <p className="mt-6 text-lg text-muted leading-relaxed">{c.summary}</p>
                <div className="mt-8 flex flex-wrap gap-2">
                  {c.services.map((s) => <span key={s} className="rounded-full border border-ink/15 px-4 py-2 text-sm">{s}</span>)}
                </div>
              </div>
            </Reveal>
          ))}
        </Container>
      </section>
    </SiteLayout>
  );
}

export function AboutPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="O nás"
        title={<>Jsme digifire. <span className="text-fire">Zapalujeme</span> digitální růst.</>}
        text="Vznikli jsme v roce 2014 s jednoduchou myšlenkou: digitální projekty mají přinášet výsledky, ne jen faktury. Dnes jsme tým více než 70 specialistů v Praze, Brně a Bratislavě."
      />
      <section className="py-20 sm:py-28">
        <Container>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {stats.map((s, i) => (
              <Reveal key={s.label} delay={i * 0.06} className="border-t-2 border-ink pt-6">
                <div className="font-display text-5xl sm:text-6xl font-bold tracking-tight">{s.value}</div>
                <div className="mt-2 font-medium">{s.label}</div>
                <div className="text-sm text-muted">{s.note}</div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-20 sm:pb-28">
        <Container className="grid lg:grid-cols-[1fr_1.4fr] gap-12">
          <Reveal><Eyebrow>Náš příběh</Eyebrow></Reveal>
          <Reveal delay={0.1} className="space-y-6 text-lg text-muted leading-relaxed">
            <p className="font-display text-2xl sm:text-3xl text-ink leading-snug tracking-[-0.02em]">Začínali jsme jako malé studio tří vývojářů. Dnes pomáháme lídrům trhu v energetice, výrobě, retailu i financích.</p>
            <p>Za dvanáct let jsme se naučili, že technologie samy o sobě nic neřeší. Rozdíl dělá schopnost propojit byznysové cíle, potřeby lidí a správně zvolenou architekturu — a pak to dotáhnout do konce.</p>
            <p>Proto u nás najdete strategy, UX designéry, vývojáře, datové inženýry, AI specialisty i marketéry. Pracují v malých seniorních týmech, které mají plnou odpovědnost za výsledek a s klientem komunikují napřímo, bez zbytečných prostředníků.</p>
          </Reveal>
        </Container>
      </section>

      <section className="bg-ink text-white py-20 sm:py-28">
        <Container>
          <Reveal>
            <Eyebrow light>Hodnoty</Eyebrow>
            <h2 className="mt-5 text-4xl sm:text-6xl font-bold tracking-[-0.04em]">Na čem nám záleží</h2>
          </Reveal>
          <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-4">
            {values.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06} className="rounded-3xl bg-ink-2 border border-white/10 p-8">
                <div className="font-display text-ember font-bold">0{i + 1}</div>
                <h3 className="mt-6 text-2xl font-semibold">{v.title}</h3>
                <p className="mt-3 text-white/55 leading-relaxed">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-20 sm:py-28">
        <Container>
          <Reveal><Eyebrow>Jak pracujeme</Eyebrow></Reveal>
          <div className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((p) => (
              <Reveal key={p.step} className="border-t-2 border-ink pt-6">
                <div className="font-display text-ember font-bold">{p.step}</div>
                <h3 className="mt-3 text-2xl font-semibold">{p.title}</h3>
                <p className="mt-3 text-muted leading-relaxed">{p.text}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-8">
        <Container>
          <Reveal><Eyebrow>Kanceláře</Eyebrow></Reveal>
          <div className="mt-8 grid md:grid-cols-3 gap-4">
            {company.offices.map((o) => (
              <div key={o.city} className="rounded-3xl bg-white border border-ink/10 p-8">
                <MapPin className="w-6 h-6 text-ember" />
                <h3 className="mt-6 text-3xl font-bold tracking-tight">{o.city}</h3>
                <p className="mt-1 text-muted">{o.address}</p>
                <p className="mt-4 text-sm font-medium">{o.note}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>
    </SiteLayout>
  );
}

const jobs = [
  { title: "Senior React / Next.js vývojář", place: "Praha / Brno / remote", type: "Full-time" },
  { title: "AI Engineer (LLM & agenti)", place: "Praha / remote", type: "Full-time" },
  { title: "UX/UI designér", place: "Brno", type: "Full-time" },
  { title: "Salesforce konzultant", place: "Praha / Bratislava", type: "Full-time" },
  { title: "Project manager", place: "Praha", type: "Full-time" },
];

const perks = [
  { icon: Laptop, t: "Hybridní práce", d: "Kancelář, home office nebo kombinace." },
  { icon: GraduationCap, t: "Vzdělávání", d: "Rozpočet na kurzy, certifikace a konference." },
  { icon: Clock, t: "Flexibilní čas", d: "Na výsledcích záleží víc než na příchodu." },
  { icon: Plane, t: "5 týdnů dovolené", d: "Plus 3 sick days ročně." },
  { icon: Heart, t: "MultiSport & zdraví", d: "Sport, prevence a psychologická podpora." },
  { icon: Coffee, t: "Tým, který baví", d: "Hackathony, firemní výjezdy a skvělá káva." },
];

export function CareerPage() {
  return (
    <SiteLayout>
      <PageHero
        eyebrow="Kariéra"
        title={<>Pracujte na projektech, které <span className="text-fire">mají dopad</span>.</>}
        text="Hledáme lidi, kteří chtějí růst, nebojí se odpovědnosti a baví je dělat věci pořádně. Nabízíme seniorní kolegy, zajímavé klienty a prostor pro vlastní nápady."
      />
      <section className="py-20 sm:py-28">
        <Container>
          <Reveal><Eyebrow>Otevřené pozice</Eyebrow></Reveal>
          <div className="mt-8 border-t border-ink/10">
            {jobs.map((j) => (
              <a key={j.title} href={`mailto:${company.email}?subject=${encodeURIComponent("Kariéra: " + j.title)}`} className="group flex flex-col sm:flex-row sm:items-center justify-between gap-2 py-7 border-b border-ink/10">
                <span className="text-2xl font-display font-semibold tracking-tight group-hover:text-ember transition-colors">{j.title}</span>
                <span className="text-muted">{j.place} · {j.type}</span>
              </a>
            ))}
          </div>
        </Container>
      </section>
      <section className="pb-8">
        <Container>
          <Reveal><Eyebrow>Co u nás získáte</Eyebrow></Reveal>
          <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {perks.map((p) => (
              <div key={p.t} className="rounded-3xl bg-white border border-ink/10 p-8">
                <p.icon className="w-6 h-6 text-ember" strokeWidth={1.6} />
                <h3 className="mt-6 text-xl font-semibold">{p.t}</h3>
                <p className="mt-2 text-muted">{p.d}</p>
              </div>
            ))}
          </div>
          <div className="mt-10"><ButtonLink to="/kontakt" variant="outlineDark">Pošlete nám otevřenou přihlášku</ButtonLink></div>
        </Container>
      </section>
    </SiteLayout>
  );
}

export function PrivacyPage() {
  return (
    <SiteLayout cta={false}>
      <PageHero eyebrow="Právní informace" title="Ochrana osobních údajů" />
      <section className="py-20">
        <Container className="max-w-3xl space-y-5 text-muted leading-relaxed">
          <p>Správcem osobních údajů je {company.legal}. Údaje z kontaktního formuláře (jméno, e-mail, telefon, společnost a zpráva) zpracováváme výhradně za účelem odpovědi na vaši poptávku, a to na základě oprávněného zájmu a po dobu nezbytně nutnou, nejdéle 24 měsíců.</p>
          <p>Údaje nepředáváme třetím stranám s výjimkou poskytovatelů technické infrastruktury (hosting, databáze), kteří je zpracovávají na základě smlouvy o zpracování.</p>
          <p>Máte právo na přístup, opravu, výmaz, omezení zpracování a vznést námitku. Kontaktujte nás na <a className="text-ember" href={`mailto:${company.email}`}>{company.email}</a>. Máte také právo podat stížnost u Úřadu pro ochranu osobních údajů.</p>
          <p className="flex gap-2 text-sm"><Check className="w-4 h-4 text-ember mt-0.5" />Tento text je vzorový — před spuštěním jej nechte zkontrolovat právníkem.</p>
        </Container>
      </section>
    </SiteLayout>
  );
}
