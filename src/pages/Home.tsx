import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowUpRight, Quote, Sparkles } from "lucide-react";
import { SiteLayout } from "../components/Layout";
import { Container, Eyebrow, Reveal, ButtonLink, TextLink, Icon } from "../components/ui";
import { services, industries, cases, stats, process, testimonials, techLogos } from "../content";

const categories = ["Vše", "Strategie", "Experience", "Technologie", "Růst"] as const;

function Hero() {
  return (
    <section className="relative bg-ink text-white overflow-hidden">
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="absolute -top-56 right-[-15%] w-[820px] h-[820px] rounded-full bg-ember/30 blur-[160px] pointer-events-none" />
      <div className="absolute bottom-[-30%] left-[-10%] w-[520px] h-[520px] rounded-full bg-amber/10 blur-[140px] pointer-events-none" />
      <Container className="relative pt-40 pb-20 sm:pt-48 sm:pb-28">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-sm text-white/80">
            <Sparkles className="w-4 h-4 text-amber" /> Nově: AI Readiness audit za 10 dní
          </div>
          <h1 className="mt-8 text-[44px] leading-[1] sm:text-7xl lg:text-[104px] font-bold tracking-[-0.045em] max-w-6xl">
            Digitální růst,<br />který <span className="text-fire">hoří dlouho.</span>
          </h1>
          <p className="mt-8 text-lg sm:text-xl text-white/65 max-w-2xl leading-relaxed">
            Proměňujeme AI, data a technologie ve skutečné obchodní výsledky. Strategie. Design. Vývoj. Provoz. Postaveno tak, aby to fungovalo — a škálovalo.
          </p>
          <div className="mt-10 flex flex-wrap gap-4">
            <ButtonLink to="/kontakt">Probrat projekt</ButtonLink>
            <ButtonLink to="/sluzby" variant="outline">Naše služby</ButtonLink>
          </div>
        </motion.div>

        <div className="mt-24 grid grid-cols-2 lg:grid-cols-4 border-t border-white/10">
          {stats.map((s, i) => (
            <Reveal key={s.label} delay={i * 0.08} className={`pt-8 pb-2 pr-6 ${i % 2 ? "pl-6 border-l border-white/10" : ""} ${i === 2 ? "lg:pl-6 lg:border-l" : ""}`}>
              <div className="font-display text-4xl sm:text-5xl font-bold tracking-tight">{s.value}</div>
              <div className="mt-2 text-white font-medium">{s.label}</div>
              <div className="text-sm text-white/45">{s.note}</div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function TechMarquee() {
  const row = [...techLogos, ...techLogos];
  return (
    <section className="bg-ink border-t border-white/10 py-8 overflow-hidden">
      <div className="flex w-max animate-marquee gap-16 pr-16">
        {row.map((t, i) => (
          <span key={i} className="font-display text-xl sm:text-2xl font-semibold text-white/30 whitespace-nowrap">{t}</span>
        ))}
      </div>
    </section>
  );
}

function Intro() {
  return (
    <section className="py-24 sm:py-32">
      <Container className="grid lg:grid-cols-[1fr_1.3fr] gap-12 items-start">
        <Reveal><Eyebrow>Kdo jsme</Eyebrow></Reveal>
        <Reveal delay={0.1}>
          <p className="font-display text-3xl sm:text-[42px] leading-[1.15] tracking-[-0.025em] font-medium">
            Jsme kompletní digitální partner. <span className="text-muted">Spojujeme strategy, designéry, vývojáře a datové specialisty do jednoho týmu, který přebírá odpovědnost za výsledek — od první myšlenky po provoz.</span>
          </p>
          <div className="mt-10"><TextLink to="/o-nas">Více o nás</TextLink></div>
        </Reveal>
      </Container>
    </section>
  );
}

function ServicesGrid() {
  const [cat, setCat] = useState<(typeof categories)[number]>("Vše");
  const list = cat === "Vše" ? services : services.filter((s) => s.category === cat);
  return (
    <section className="pb-24 sm:pb-32">
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-12">
          <Reveal>
            <Eyebrow>Služby</Eyebrow>
            <h2 className="mt-5 text-4xl sm:text-6xl font-bold tracking-[-0.04em] leading-[1.02]">Váš kompletní<br />digitální partner</h2>
          </Reveal>
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button key={c} onClick={() => setCat(c)} className={`px-4 py-2 rounded-full text-sm font-medium border transition-all ${cat === c ? "bg-ink text-white border-ink" : "border-ink/15 text-ink/70 hover:border-ink/40"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>
        <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-px bg-ink/10 rounded-3xl overflow-hidden border border-ink/10">
          {list.map((s) => (
            <motion.div layout key={s.slug} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <Link to={`/sluzby/${s.slug}`} className="group relative flex flex-col h-full bg-paper p-8 sm:p-10 hover:bg-white transition-colors">
                <div className="flex justify-between items-start">
                  <div className="w-12 h-12 rounded-2xl bg-ink text-white flex items-center justify-center group-hover:bg-ember transition-colors">
                    <Icon name={s.icon} />
                  </div>
                  <ArrowUpRight className="w-5 h-5 text-ink/30 group-hover:text-ember transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
                <div className="mt-10 text-xs uppercase tracking-[0.18em] text-muted">{s.category}</div>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight">{s.title}</h3>
                <p className="mt-3 text-muted leading-relaxed">{s.short}</p>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </Container>
    </section>
  );
}

function Industries() {
  return (
    <section className="bg-ink text-white py-24 sm:py-32">
      <Container>
        <div className="grid lg:grid-cols-[1fr_1fr] gap-10 mb-16">
          <Reveal>
            <Eyebrow light>Odvětví</Eyebrow>
            <h2 className="mt-5 text-4xl sm:text-6xl font-bold tracking-[-0.04em] leading-[1.02]">Každá roadmapa má zkratku. <span className="text-white/40">My ji najdeme první.</span></h2>
          </Reveal>
          <Reveal delay={0.1} className="lg:pt-14">
            <p className="text-white/60 text-lg leading-relaxed">Rozumíme specifikům odvětví, ve kterých naši klienti podnikají. Díky tomu nemusíme začínat od nuly a víme, která řešení opravdu fungují.</p>
            <div className="mt-6"><TextLink to="/odvetvi" light>Všechna odvětví</TextLink></div>
          </Reveal>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {industries.slice(0, 4).map((ind, i) => (
            <Reveal key={ind.title} delay={i * 0.06}>
              <Link to="/odvetvi" className="group block h-full rounded-3xl bg-ink-2 border border-white/10 p-8 hover:border-ember/60 transition-colors">
                <Icon name={ind.icon} className="w-8 h-8 text-ember" />
                <h3 className="mt-16 text-2xl font-semibold">{ind.title}</h3>
                <p className="mt-3 text-white/55 text-[15px] leading-relaxed line-clamp-4">{ind.text}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Cases() {
  return (
    <section className="py-24 sm:py-32">
      <Container>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <Reveal>
            <Eyebrow>Reference</Eyebrow>
            <h2 className="mt-5 text-4xl sm:text-6xl font-bold tracking-[-0.04em] leading-[1.02]">Výsledky, které<br />se dají změřit</h2>
          </Reveal>
          <ButtonLink to="/reference" variant="outlineDark">Všechny reference</ButtonLink>
        </div>
        <div className="grid lg:grid-cols-2 gap-6">
          {cases.slice(0, 2).map((c, i) => (
            <Reveal key={c.slug} delay={i * 0.1}>
              <Link to="/reference" className="group block">
                <div className={`relative aspect-[16/11] rounded-3xl bg-gradient-to-br ${c.color} overflow-hidden p-8 flex flex-col justify-between text-white`}>
                  <div className="absolute inset-0 bg-grid opacity-60" />
                  <span className="relative self-start rounded-full bg-white/15 backdrop-blur px-3 py-1 text-sm">{c.industry}</span>
                  <div className="relative grid grid-cols-2 gap-4">
                    {c.metrics.map((m) => (
                      <div key={m.label}>
                        <div className="font-display text-5xl sm:text-6xl font-bold tracking-tight">{m.value}</div>
                        <div className="text-white/80 text-sm mt-1">{m.label}</div>
                      </div>
                    ))}
                  </div>
                </div>
                <div className="mt-6 flex justify-between gap-6">
                  <div>
                    <div className="text-sm text-muted">{c.client}</div>
                    <h3 className="mt-1 text-2xl font-semibold tracking-tight group-hover:text-ember transition-colors">{c.title}</h3>
                  </div>
                  <ArrowUpRight className="w-6 h-6 shrink-0 mt-6 text-ink/30 group-hover:text-ember" />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function AiBlock() {
  return (
    <section className="pb-24 sm:pb-32">
      <Container>
        <div className="rounded-[32px] bg-sand p-8 sm:p-16 grid lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <Eyebrow>AI výhoda</Eyebrow>
            <h2 className="mt-5 text-4xl sm:text-5xl font-bold tracking-[-0.04em] leading-[1.05]">AI, která šetří čas a peníze. Ne jen slajdy.</h2>
            <p className="mt-6 text-muted text-lg leading-relaxed">Za 10 pracovních dní zmapujeme vaše procesy, najdeme use-casy s nejvyšší návratností a připravíme plán nasazení včetně odhadu úspor. Výstupem je konkrétní roadmapa, ne obecná prezentace.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <ButtonLink to="/sluzby/ai-a-data">AI & data</ButtonLink>
              <ButtonLink to="/kontakt" variant="outlineDark">Objednat AI audit</ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <div className="grid grid-cols-2 gap-4">
              {[
                { v: "10 dní", l: "od workshopu po roadmapu" },
                { v: "40 %", l: "průměrná úspora času v procesu" },
                { v: "3–6 měs.", l: "typická návratnost investice" },
                { v: "AI Act", l: "governance a soulad v ceně" },
              ].map((x) => (
                <div key={x.l} className="rounded-2xl bg-paper p-6">
                  <div className="font-display text-3xl font-bold tracking-tight text-ember">{x.v}</div>
                  <div className="mt-2 text-sm text-muted">{x.l}</div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

function Process() {
  return (
    <section className="pb-24 sm:pb-32">
      <Container>
        <Reveal>
          <Eyebrow>Jak pracujeme</Eyebrow>
          <h2 className="mt-5 text-4xl sm:text-6xl font-bold tracking-[-0.04em] leading-[1.02] max-w-3xl">Od nápadu k výsledku ve čtyřech krocích</h2>
        </Reveal>
        <div className="mt-14 grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {process.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.08} className="border-t-2 border-ink pt-6">
              <div className="font-display text-ember font-bold">{p.step}</div>
              <h3 className="mt-3 text-2xl font-semibold">{p.title}</h3>
              <p className="mt-3 text-muted leading-relaxed">{p.text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Testimonials() {
  return (
    <section className="pb-8">
      <Container className="grid lg:grid-cols-2 gap-6">
        {testimonials.map((t, i) => (
          <Reveal key={i} delay={i * 0.1} className="rounded-3xl bg-white border border-ink/10 p-8 sm:p-12">
            <Quote className="w-8 h-8 text-ember" />
            <p className="mt-6 font-display text-2xl leading-snug tracking-tight">„{t.quote}“</p>
            <div className="mt-8 text-sm"><span className="font-semibold">{t.name}</span><span className="text-muted"> · {t.company}</span></div>
          </Reveal>
        ))}
      </Container>
    </section>
  );
}

export default function Home() {
  return (
    <SiteLayout>
      <Hero />
      <TechMarquee />
      <Intro />
      <ServicesGrid />
      <Industries />
      <Cases />
      <AiBlock />
      <Process />
      <Testimonials />
    </SiteLayout>
  );
}
