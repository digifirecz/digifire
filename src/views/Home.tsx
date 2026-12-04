"use client";
import { ToolIcon } from "../components/ToolIcon";
import { HeroMark } from "../components/HeroMark";
import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUpRight, ArrowDown, ArrowLeft, ArrowRight, UserRound } from "lucide-react";
import { SiteLayout } from "../components/Layout";
import { Container, Eyebrow, Reveal, ButtonLink, Icon, Photo, Squiggle } from "../components/ui";
import { SplitReveal } from "../components/fx";
import { useSite, useI18n } from "../lib/site";
import { ReferenceCard } from "../components/ReferenceCard";
import { ServiceCard } from "../components/ServiceCard";

/** Jednotný nadpis sekce: malý štítek + velký titulek + volitelný doprovodný text. */
function SectionHead({ eyebrow, title, text, light = false }: { eyebrow: string; title: ReactNode; text?: string; light?: boolean }) {
  return (
    <Reveal className="max-w-3xl">
      <Eyebrow light={light}>{eyebrow}</Eyebrow>
      <h2 className="mt-3 t-h2">{title}</h2>
      {text && <p className={`mt-5 t-lead ${light ? "text-white/65" : "text-muted"}`}>{text}</p>}
    </Reveal>
  );
}

/* 1 ---------- ÚVOD: co děláte? ---------- */
function Hero() {
  const { c, t, path } = useI18n();
  return (
    <section className="relative overflow-hidden bg-ink text-white">
      {/* Pozadí: jemná mřížka + oranžová záře */}
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="absolute -top-48 -right-40 w-[760px] h-[760px] glow [--a:.25] pointer-events-none" />
      <div className="absolute -bottom-56 -left-40 w-[520px] h-[520px] glow [--a:.10] pointer-events-none" />

      <Container className="relative pt-40 sm:pt-48 pb-24 sm:pb-32">
        <div className="relative">
        {/* Vpravo velká zápalka z loga se štítky služeb (jen na větších obrazovkách) */}
        <div className="hidden lg:block absolute right-0 top-1/2 -translate-y-[45%] w-[300px] xl:w-[400px]">
          <HeroMark />
        </div>
        <div className="relative max-w-4xl">
          <h1 className="t-display">
            <SplitReveal text={t.home.h1[0]} delay={0} wordClass={(_, i) => (i === 0 ? "text-ember" : "")} />
            <br />
            <SplitReveal text={t.home.h1[1]} delay={0.08} />
          </h1>
          <p className="hero-rise mt-8 t-lead text-white/70 max-w-xl xl:max-w-2xl">
            {t.home.lead[0]}<Squiggle>{t.home.lead[1]}</Squiggle>{t.home.lead[2]}
          </p>
          <div className="hero-rise mt-10 flex flex-wrap items-center gap-3">
            <ButtonLink to={path("contact")} variant="fire">{t.cta.ignite}</ButtonLink>
            <ButtonLink to={path("services")} variant="outline">{t.home.whatWeDo}</ButtonLink>
          </div>
        </div>
        </div>

        {/* Pruh s čísly: jen pravdivé údaje, které zákazníkovi něco slibují */}
        <dl className="hero-rise relative mt-16 sm:mt-20 pt-8 border-t border-white/10 grid grid-cols-2 lg:grid-cols-4 gap-y-8 gap-x-6">
          {c.stats.map((st) => (
            <div key={st.label}>
              <dt className="sr-only">{st.label}</dt>
              <dd className="font-display font-bold tracking-[-0.03em] text-4xl sm:text-5xl leading-none text-white">
                {st.value}<span className="text-ember">{st.unit}</span>
              </dd>
              <dd className="mt-2 text-sm sm:text-[15px] text-white/60">{st.label}</dd>
            </div>
          ))}
        </dl>
      </Container>

      {/* Šipka dolů: naznačuje, že stránka pokračuje */}
      <motion.a
        href="#co-delame"
        aria-label={t.home.scrollDown}
        onClick={(e) => { e.preventDefault(); document.getElementById("co-delame")?.scrollIntoView({ behavior: "smooth" }); }}
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }}
        className="absolute bottom-6 sm:bottom-8 left-1/2 -translate-x-1/2 w-11 h-11 rounded-full border border-white/25 text-white/80 flex items-center justify-center hover:border-white hover:bg-white/10 hover:text-white transition-colors duration-300"
      >
        <motion.span animate={{ y: [0, 4, 0] }} transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}>
          <ArrowDown className="w-5 h-5" />
        </motion.span>
      </motion.a>
    </section>
  );
}

/* 2 ---------- CO DĚLÁME: co přesně umíte? ---------- */
function Services() {
  const { c, t, path } = useI18n();
  const track = useRef<HTMLDivElement>(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const update = () => {
    const el = track.current;
    if (!el) return;
    setEdge({ start: el.scrollLeft < 8, end: el.scrollLeft + el.clientWidth > el.scrollWidth - 8 });
  };
  useEffect(() => { update(); window.addEventListener("resize", update); return () => window.removeEventListener("resize", update); }, []);
  // posun o šířku jedné karty (včetně mezery)
  const scroll = (dir: 1 | -1) => {
    const el = track.current;
    const card = el?.querySelector<HTMLElement>("[data-card]");
    if (el && card) el.scrollBy({ left: dir * (card.offsetWidth + 20), behavior: "smooth" });
  };
  const arrow = "absolute top-1/2 -translate-y-1/2 z-10 hidden sm:flex w-12 h-12 rounded-full bg-white border border-ink/15 shadow-[0_6px_20px_-6px_rgba(11,11,12,0.25)] items-center justify-center text-ink transition-colors duration-300 hover:bg-ink hover:text-white hover:border-ink disabled:bg-paper disabled:text-ink/25 disabled:border-ink/10 disabled:shadow-none disabled:cursor-default disabled:hover:bg-paper disabled:hover:text-ink/25";
  return (
    <section id="co-delame" className="py-20 sm:py-28 bg-white border-b border-ink/10 scroll-mt-16">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHead eyebrow={t.home.whatWeDo} title={t.home.servicesTitle} text={t.home.servicesText} />
          <Reveal className="shrink-0">
            <ButtonLink to={path("services")} variant="outlineDark">{t.home.allServices}</ButtonLink>
          </Reveal>
        </div>
        {/* Služby v jednom vodorovném pásu: šipky, tažení prstem nebo touchpadem; karty se zarovnají */}
        <div className="relative">
        <button type="button" onClick={() => scroll(-1)} disabled={edge.start} aria-label={t.home.prev} className={`${arrow} left-0 -translate-x-1/2`}><ArrowLeft className="w-5 h-5" /></button>
        <button type="button" onClick={() => scroll(1)} disabled={edge.end} aria-label={t.home.next} className={`${arrow} right-0 translate-x-1/2`}><ArrowRight className="w-5 h-5" /></button>
        <div
          ref={track}
          onScroll={update}
          className="mt-12 pt-2 pb-6 flex gap-5 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {c.services.map((s) => (
            <div key={s.slug} data-card className="snap-start shrink-0 w-[82%] sm:w-[46%] lg:w-[calc((100%-2.5rem)/3.25)]">
              <ServiceCard s={s} />
            </div>
          ))}
        </div>
        </div>
        <ToolsMarquee />
      </Container>
    </section>
  );
}

/* 2b ---------- PRACUJEME S: živý běžící pás nástrojů ---------- */
function ToolsMarquee() {
  const { c, t } = useI18n();
  const all = c.tools.flatMap((g) => g.items.map((name) => ({ name, group: g.group })));
  const half = Math.ceil(all.length / 2);
  const rows = [all.slice(0, half), all.slice(half)];
  return (
    <div className="mt-14 pt-10 border-t border-ink/10">
      <div className="text-sm font-semibold">{t.home.workWith}</div>
      <div className="mt-6 space-y-3 overflow-hidden md:[mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        {rows.map((row, r) => (
          <div key={r} className="group/row flex w-max">
            {[0, 1].map((copy) => (
              <div key={copy} aria-hidden={copy === 1}
                className={`flex shrink-0 gap-3 pr-3 animate-marquee-full group-hover/row:[animation-play-state:paused] ${r === 1 ? "[animation-direction:reverse]" : ""}`}>
                {row.map((t) => (
                  <span key={t.name} className="inline-flex items-center gap-2 whitespace-nowrap rounded-full bg-paper border border-ink/10 px-4 py-2.5">
                    <ToolIcon name={t.name} />
                    <span className="font-display font-semibold">{t.name}</span>
                    <span className="text-xs text-muted">{t.group}</span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

/* 3 ---------- PROČ MY: proč zrovna vy? ---------- */
function WhyUs() {
  const { c, t, path } = useI18n();
  const [a, b, end] = t.home.whyTitle;
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHead eyebrow={t.home.whyEyebrow} title={<>{a}<Squiggle>{b}</Squiggle>{end}</>} />
          <Reveal className="shrink-0"><ButtonLink to={path("portfolio")} variant="outlineDark">{t.home.viewPortfolio}</ButtonLink></Reveal>
        </div>
        <div className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {c.values.map((v, i) => (
            <Reveal key={v.title} delay={i * 0.06}>
              <span className="w-12 h-12 rounded-2xl bg-ember/10 text-ember flex items-center justify-center"><Icon name={v.icon} /></span>
              <h3 className="mt-5 t-h4">{v.title}</h3>
              <p className="mt-2 text-muted leading-relaxed">{v.text}</p>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* 4 ---------- POSTUP: jak to bude vypadat? ---------- */
function Process() {
  const { c, t } = useI18n();
  return (
    <section id="jak-pracuji" className="py-20 sm:py-28 bg-white border-y border-ink/10 scroll-mt-20">
      <Container>
        <SectionHead eyebrow={t.home.processEyebrow} title={t.home.processTitle} />
        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
          {c.process.map((p, i) => (
            <Reveal key={p.step} delay={i * 0.06} className="group/step">
              <div className="mb-8 aspect-[4/3] rounded-3xl overflow-hidden bg-sand">
                <Photo src={p.image} alt={p.title} className="w-full h-full transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover/step:scale-[1.04]" />
              </div>
              <div className="relative pt-8 border-t border-ink/15">
                <span className="absolute -top-[7px] left-0 w-3.5 h-3.5 rounded-full bg-ember" />
                <div className="t-step">{p.step}</div>
                <h3 className="mt-2 t-h3">{p.title}</h3>
                <p className="mt-2 text-muted leading-relaxed">{p.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* 4b ---------- ZAKLADATEL: kdo za tím stojí? (ikonka, dokud nebude skutečná fotka) ---------- */
const FOUNDER_LINKEDIN = "https://www.linkedin.com/in/filip-machala-54bb95453/";

function Founder() {
  const { t } = useI18n();
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <Reveal className="relative overflow-hidden rounded-[32px] bg-ink text-white px-6 py-12 sm:px-12 sm:py-16 lg:px-16">
          <div aria-hidden className="pointer-events-none absolute -top-32 -right-32 w-96 h-96 rounded-full bg-ember/25 blur-3xl" />
          <div className="relative grid md:grid-cols-[auto_1fr] gap-10 md:gap-14 items-center">
            <div className="flex md:flex-col items-center gap-5">
              <span className="w-24 h-24 sm:w-36 sm:h-36 rounded-full bg-white/[0.06] border border-white/15 flex items-center justify-center">
                <UserRound className="w-12 h-12 sm:w-16 sm:h-16 text-ember" strokeWidth={1.5} />
              </span>
              <span className="md:text-center">
                <span className="block font-display text-xl font-bold">Filip Machala</span>
                <span className="text-sm text-white/55">{t.home.founderRole}</span>
              </span>
            </div>
            <div>
              <Eyebrow light>{t.home.founderEyebrow}</Eyebrow>
              <blockquote className="mt-5 font-display text-xl sm:text-2xl leading-snug tracking-[-0.01em] text-white/90">
                <span className="text-ember">„</span>{t.home.founderQuote}<span className="text-ember">“</span>
              </blockquote>
              {FOUNDER_LINKEDIN && (
                <a href={FOUNDER_LINKEDIN} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-1.5 text-sm text-white/60 hover:text-ember transition-colors">
                  LinkedIn <ArrowUpRight className="w-4 h-4" />
                </a>
              )}
            </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}

/* 5 ---------- REFERENCE: máte to za sebou? (zobrazí se po doplnění v content.ts) ---------- */
function References() {
  const { references } = useSite();
  const { t, path } = useI18n();
  if (references.length === 0) return null;
  return (
    <section className="py-20 sm:py-28">
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <SectionHead eyebrow={t.nav.portfolio} title={<>{t.home.refsTitle[0]}<Squiggle>{t.home.refsTitle[1]}</Squiggle></>} />
          <Reveal className="shrink-0"><ButtonLink to={path("portfolio")} variant="outlineDark">{t.home.fullPortfolio}</ButtonLink></Reveal>
        </div>
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {references.slice(0, 3).map((r, i) => (
            <Reveal key={r.title} delay={i * 0.08}><ReferenceCard r={r} /></Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* 5b ---------- RECENZE (jen skutečné; zobrazí se po doplnění) ---------- */
function Testimonials() {
  const { testimonials } = useSite();
  const { t: tr } = useI18n();
  if (testimonials.length === 0) return null;
  return (
    <section className="pb-20 sm:pb-28">
      <Container>
        <SectionHead eyebrow={tr.home.reviewsEyebrow} title={tr.home.reviewsTitle} />
        <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.06} className="flex flex-col rounded-3xl bg-white border border-ink/10 p-7">
              <p className="t-h4 font-medium leading-snug flex-1">„{t.quote}“</p>
              <div className="mt-6 flex items-center gap-3">
                {t.photo ? <img src={t.photo} alt="" className="w-11 h-11 rounded-full object-cover" /> : <span className="w-11 h-11 rounded-full bg-ember text-white flex items-center justify-center font-semibold">{t.name[0]}</span>}
                <span><span className="block font-semibold">{t.name}</span><span className="text-sm text-muted">{t.role}, {t.company}</span></span>
              </div>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

/* 1b ---------- LOGA KLIENTŮ (zobrazí se po doplnění) ---------- */
function ClientLogos() {
  const { clients } = useSite();
  const { t } = useI18n();
  if (clients.length === 0) return null;
  return (
    <section className="pt-14 sm:pt-16">
      <Container>
        <p className="text-sm text-muted text-center">{t.home.trustedBy}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
          {clients.map((c) => c.logo
            ? <img key={c.name} src={c.logo} alt={c.name} className="h-8 w-auto opacity-60 grayscale hover:opacity-100 hover:grayscale-0 transition" />
            : <span key={c.name} className="font-display text-xl font-bold text-ink/40">{c.name}</span>)}
        </div>
      </Container>
    </section>
  );
}

export default function Home() {
  return (
    <SiteLayout cta="full">
      <Hero />
      <ClientLogos />
      <Services />
      <WhyUs />
      <Process />
      <Founder />
      <References />
      <Testimonials />
    </SiteLayout>
  );
}
