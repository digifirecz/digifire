"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowUpRight, ArrowRight, Check, MousePointerClick, Monitor, Tablet, Smartphone, MoveVertical, MoreHorizontal, Grid3X3, Clapperboard, UserSquare, Phone as PhoneIcon, MessageCircle, X, ChevronLeft, ChevronRight, Layers, Maximize2 } from "lucide-react";
import { SiteLayout } from "../components/Layout";
import { Container, Reveal, Eyebrow, ButtonLink } from "../components/ui";
import { useI18n } from "../lib/site";
import type { CaseStudy } from "../case-studies";
import { contents } from "../i18n";

/** Rámeček telefonu kolem snímku. */
function Phone({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="rounded-[34px] bg-[#111113] p-2 shadow-[0_30px_60px_-25px_rgba(0,0,0,.55)] ring-1 ring-white/10">
      <div className="relative overflow-hidden rounded-[27px]">
        <Image src={src} alt={alt} width={600} height={1300} sizes="(min-width: 1024px) 300px, 45vw" className="w-full h-auto" />
        <span className="absolute top-2 left-1/2 -translate-x-1/2 w-20 h-5 rounded-full bg-[#111113]" />
      </div>
    </div>
  );
}


/** Náhled webu v zařízeních: přepínač Počítač / Tablet / Mobil, rámeček se plynule změní a web jde uvnitř posouvat. */
function DevicePreview({ devices, name, light }: { devices: { desktop: string; tablet: string; mobile: string }; name: string; light?: boolean }) {
  const { locale } = useI18n();
  const [d, setD] = useState<"desktop" | "tablet" | "mobile">("desktop");
  const L = locale === "en"
    ? { desktop: "Desktop", tablet: "Tablet", mobile: "Mobile", hint: "Scroll inside the preview" }
    : { desktop: "Počítač", tablet: "Tablet", mobile: "Mobil", hint: "Posouvejte uvnitř náhledu" };
  const tabs = [
    { id: "desktop" as const, Icon: Monitor },
    { id: "tablet" as const, Icon: Tablet },
    { id: "mobile" as const, Icon: Smartphone },
  ];
  const frame = {
    desktop: "max-w-5xl rounded-[18px] p-1.5 sm:p-2",
    tablet: "max-w-[560px] rounded-[34px] p-3",
    mobile: "max-w-[310px] rounded-[40px] p-2.5",
  }[d];
  const screen = { desktop: "h-[300px] sm:h-[520px] rounded-[12px]", tablet: "h-[560px] sm:h-[680px] rounded-[22px]", mobile: "h-[560px] sm:h-[600px] rounded-[30px]" }[d];
  return (
    <div>
      <div className="flex flex-col items-center gap-3">
        <div role="tablist" className={`inline-flex gap-1 rounded-full p-1 ${light ? "bg-white/10" : "bg-ink/5"}`}>
          {tabs.map(({ id, Icon }) => (
            <button key={id} role="tab" aria-selected={d === id} onClick={() => setD(id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-colors ${d === id ? (light ? "bg-white text-ink" : "bg-ink text-white") : (light ? "text-white/70 hover:text-white" : "text-ink/60 hover:text-ink")}`}>
              <Icon className="w-4 h-4" />{L[id]}
            </button>
          ))}
        </div>
        <span className={`inline-flex items-center gap-1.5 text-xs ${light ? "text-white/55" : "text-muted"}`}><MoveVertical className="w-3.5 h-3.5" />{L.hint}</span>
      </div>
      <div className={`mt-8 mx-auto bg-[#151517] shadow-[0_40px_80px_-30px_rgba(0,0,0,.6)] ring-1 ring-white/10 transition-[max-width,border-radius,padding] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${frame}`}>
        {d === "desktop" && (
          <div className="flex items-center gap-1.5 px-3 py-2">
            {["#ff5f57", "#febc2e", "#28c840"].map((c) => <span key={c} className="w-2.5 h-2.5 rounded-full" style={{ background: c }} />)}
          </div>
        )}
        <div key={d} data-lenis-prevent className={`overflow-y-auto overscroll-contain bg-white transition-[height,border-radius] duration-500 ${screen}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img key={d} src={devices[d]} alt={`${name}: ${L[d]}`} loading="lazy" className="block w-full h-auto" />
        </div>
      </div>
    </div>
  );
}

/** Příspěvky jako balíček karet na sobě; kliknutím se otevře galerie na tmavém pozadí. */
function PostDeck({ posts, name }: { posts: string[]; name: string }) {
  const { locale } = useI18n();
  const [open, setOpen] = useState<number | null>(null);
  const close = () => setOpen(null);
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") setOpen((o) => (o === null ? o : (o + 1) % posts.length));
      if (e.key === "ArrowLeft") setOpen((o) => (o === null ? o : (o - 1 + posts.length) % posts.length));
    };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open, posts.length]);
  const top = posts.slice(0, 4).reverse(); // první příspěvek navrchu
  return (
    <>
      <button type="button" onClick={() => setOpen(0)} className="group relative mx-auto block w-[280px] aspect-[4/5]" aria-label={locale === "en" ? "Open all posts" : "Otevřít všechny příspěvky"}>
        {top.map((src, i) => {
          const r = [-9, -3, 4, 0][i] ?? 0, x = [-34, -12, 14, 0][i] ?? 0;
          return (
            <span key={src} className="absolute inset-0 rounded-2xl overflow-hidden shadow-[0_20px_40px_-20px_rgba(0,0,0,.45)] ring-1 ring-black/5 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:[transform:var(--h)]"
              style={{ transform: `translateX(${x}px) rotate(${r}deg)`, zIndex: i, ["--h" as string]: `translateX(${x * 1.8}px) rotate(${r * 1.6}deg)` }}>
              <Image src={src} alt="" width={1080} height={1350} sizes="300px" className="w-full h-full object-cover" />
            </span>
          );
        })}
        {posts.length > 4 && (
          <span className="absolute -top-3 -right-3 z-10 grid w-12 h-12 place-items-center rounded-full bg-ember text-white font-display font-bold shadow-lg">+{posts.length - 4}</span>
        )}
      </button>
      <div className="mt-8 flex justify-center">
        <button type="button" onClick={() => setOpen(0)} className="inline-flex items-center gap-2 rounded-full bg-ink text-white px-5 py-3 text-sm font-semibold hover:bg-ember transition-colors">
          <Layers className="w-4 h-4" />{locale === "en" ? `View all ${posts.length} posts` : `Zobrazit všech ${posts.length} příspěvků`}
        </button>
      </div>
      {open !== null && (
        <div role="dialog" aria-modal="true" className="fixed inset-0 z-[80] bg-black/90 backdrop-blur-sm flex flex-col" onClick={close}>
          <div className="flex items-center justify-between px-5 py-4 text-white/80 text-sm">
            <span>{name} · {open + 1} / {posts.length}</span>
            <button type="button" onClick={close} className="grid w-10 h-10 place-items-center rounded-full bg-white/10 hover:bg-white/20" aria-label={locale === "en" ? "Close" : "Zavřít"}><X className="w-5 h-5" /></button>
          </div>
          <div className="relative flex-1 flex items-center justify-center px-14 pb-6" onClick={(e) => e.stopPropagation()}>
            <button type="button" onClick={() => setOpen((open - 1 + posts.length) % posts.length)} className="absolute left-3 grid w-11 h-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="←"><ChevronLeft className="w-5 h-5" /></button>
            <div className="flex items-center gap-4 max-h-full">
              {[open - 1, open, open + 1].map((k, idx) => {
                const n = (k + posts.length) % posts.length;
                const center = idx === 1;
                return (
                  <button key={`${k}`} type="button" onClick={() => setOpen(n)}
                    className={`shrink-0 overflow-hidden rounded-2xl transition-all duration-300 ${center ? "w-[min(70vw,420px)] opacity-100" : "hidden md:block w-[min(22vw,240px)] opacity-40 hover:opacity-70"}`}>
                    <Image src={posts[n]} alt={`${name}: příspěvek ${n + 1}`} width={1080} height={1350} sizes="420px" className="w-full h-auto" />
                  </button>
                );
              })}
            </div>
            <button type="button" onClick={() => setOpen((open + 1) % posts.length)} className="absolute right-3 grid w-11 h-11 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label="→"><ChevronRight className="w-5 h-5" /></button>
          </div>
          <div className="flex justify-center gap-2 pb-6" onClick={(e) => e.stopPropagation()}>
            {posts.map((src, i) => (
              <button key={src} type="button" onClick={() => setOpen(i)} className={`w-10 h-12 overflow-hidden rounded-md transition-opacity ${i === open ? "ring-2 ring-white opacity-100" : "opacity-40 hover:opacity-80"}`}>
                <Image src={src} alt="" width={1080} height={1350} sizes="40px" className="w-full h-full object-cover" />
              </button>
            ))}
          </div>
        </div>
      )}
    </>
  );
}

/** Telefon s animovanými stories: samy se přehrávají (jako video), ťuknutím vlevo/vpravo se přepíná. */
function StoriesPlayer({ stories, name, avatar }: { stories: string[]; name: string; avatar?: string }) {
  const { locale } = useI18n();
  const [i, setI] = useState(0);
  const DURATION = 6500;
  useEffect(() => {
    const t = setTimeout(() => setI((x) => (x + 1) % stories.length), DURATION);
    return () => clearTimeout(t);
  }, [i, stories.length]);
  const W = PHONE_W, scale = W / 540;
  return (
    <div className="mx-auto w-fit rounded-[40px] bg-[#151517] p-2.5 shadow-[0_30px_60px_-25px_rgba(0,0,0,.5)]">
      <div className="relative overflow-hidden rounded-[32px] bg-black" style={{ width: W, height: PHONE_H }}>
        <iframe key={i} src={stories[i]} title={`${name}: story ${i + 1}`} tabIndex={-1} aria-hidden
          className="pointer-events-none absolute left-0 top-0 origin-top-left border-0" style={{ width: 540, height: 960, transform: `scale(${scale})` }} />
        {/* Ukazatele průběhu + profil */}
        <div className="absolute inset-x-0 top-0 p-3 bg-gradient-to-b from-black/50 to-transparent">
          <div className="flex gap-1">
            {stories.map((_, k) => (
              <span key={k} className="h-[3px] flex-1 rounded-full bg-white/35 overflow-hidden">
                <span className="block h-full bg-white origin-left" style={k < i ? { transform: "scaleX(1)" } : k === i ? { animation: `st-progress ${DURATION}ms linear forwards` } : { transform: "scaleX(0)" }} />
              </span>
            ))}
          </div>
          <div className="mt-2.5 flex items-center gap-2 text-white text-[13px]">
            {avatar && <Image src={avatar} alt="" width={64} height={64} className="w-7 h-7 rounded-full" />}
            <span className="font-semibold">{name.toLowerCase()}</span><span className="text-white/70">{locale === "en" ? "now" : "teď"}</span>
          </div>
        </div>
        <button type="button" aria-label="←" onClick={() => setI((i - 1 + stories.length) % stories.length)} className="absolute left-0 top-16 bottom-0 w-1/3" />
        <button type="button" aria-label="→" onClick={() => setI((i + 1) % stories.length)} className="absolute right-0 top-16 bottom-0 w-2/3" />
      </div>
      <style>{`@keyframes st-progress { from { transform: scaleX(0) } to { transform: scaleX(1) } }`}</style>
    </div>
  );
}

/** Jednotný popisek pod náhledy (ikona + text), stejný jako u náhledu webu. */
function Hint({ icon: Icon, children }: { icon: typeof MoveVertical; children: React.ReactNode }) {
  return <p className="mt-5 flex items-center justify-center gap-1.5 text-xs text-muted"><Icon className="w-3.5 h-3.5" />{children}</p>;
}
/** Společný rozměr telefonů v sekci sítí (vnitřní plocha 280 × 498 px, poměr 9:16). */
const PHONE_W = 280, PHONE_H = 498;

/** Náhled, který se po kliknutí zobrazí celý na tmavém pozadí (Esc nebo klik zavře). */
function Zoom({ src, alt, w, h, dark, bg, children }: { src: string; alt: string; w: number; h: number; dark?: boolean; bg?: string; children: React.ReactNode }) {
  const { locale } = useI18n();
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(false); };
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => { window.removeEventListener("keydown", onKey); document.body.style.overflow = ""; };
  }, [open]);
  return (
    <>
      <button type="button" onClick={() => setOpen(true)} className="group relative block w-full overflow-hidden rounded-2xl text-left cursor-zoom-in" aria-label={`${locale === "en" ? "Enlarge" : "Zvětšit"}: ${alt}`}>
        {children}
        <span className="absolute right-3 top-3 grid w-9 h-9 place-items-center rounded-full bg-black/55 text-white opacity-0 group-hover:opacity-100 transition-opacity"><Maximize2 className="w-4 h-4" /></span>
      </button>
      {open && (
        <div role="dialog" aria-modal="true" aria-label={alt} className="fixed inset-0 z-[80] bg-black/90 backdrop-blur-sm flex items-center justify-center p-4 sm:p-10 cursor-zoom-out" onClick={() => setOpen(false)}>
          <button type="button" onClick={() => setOpen(false)} className="absolute right-4 top-4 grid w-10 h-10 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20" aria-label={locale === "en" ? "Close" : "Zavřít"}><X className="w-5 h-5" /></button>
          <figure className="max-w-6xl w-full">
            <div className={`rounded-2xl overflow-hidden ${dark ? "p-8 sm:p-14" : ""}`} style={dark ? { background: bg } : undefined}>
              <Image src={src} alt={alt} width={w} height={h} sizes="100vw" className="w-full h-auto max-h-[80vh] object-contain" />
            </div>
            <figcaption className="mt-3 text-center text-sm text-white/70">{alt}</figcaption>
          </figure>
        </div>
      )}
    </>
  );
}

export function CaseStudyPage({ cs }: { cs: CaseStudy }) {
  const { locale, path, c } = useI18n();
  const t = cs.text[locale];
  const services = cs.services
    .map((slug) => c.services[contents.cs.services.findIndex((s) => s.slug === slug)]?.title)
    .filter(Boolean) as string[];
  const brand = cs.colors[1]?.hex ?? "#0B0B0C";
  const deep = cs.colors[0]?.hex ?? "#000";
  const demo = (
    <a href={cs.demoUrl} target="_blank" rel="noopener" className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full font-semibold text-[15px] bg-ember text-white hover:bg-[#e64500] transition-colors">
      {t.ctaDemo} <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" />
    </a>
  );

  return (
    <SiteLayout cta={false}>
      {/* Úvod: rám LiftDigi (tmavý jako ostatní stránky), projekt jako „obálka“ v kartě vpravo */}
      <section className="relative overflow-hidden bg-ink text-white">
        <div className="absolute inset-0 bg-grid pointer-events-none" />
        <div className="absolute -top-56 -right-40 w-[640px] h-[640px] glow [--a:.20] pointer-events-none" />
        <Container className="relative pt-36 sm:pt-44 pb-16 sm:pb-24">
          <div className="hero-in grid lg:grid-cols-[1.05fr_0.95fr] gap-12 lg:gap-16 items-center">
            <div>
              <a href={path("portfolio")} className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3.5 py-1.5 text-sm text-white/85 hover:bg-white/20">← Portfolio</a>
              <h1 className="mt-6 t-h1">{cs.name}</h1>
              <ul className="mt-6 flex flex-wrap gap-2">
                {services.map((st) => <li key={st} className="rounded-full bg-white text-ink px-3.5 py-1.5 text-sm font-semibold">{st}</li>)}
                <li className="rounded-full border border-white/30 px-3.5 py-1.5 text-sm text-white/80">{cs.kind === "klient" ? (locale === "en" ? "Client project" : "Klientský projekt") : (locale === "en" ? "Showcase project" : "Ukázkový projekt")}</li>
              </ul>
              <p className="mt-7 t-h3 font-medium leading-snug">{((x) => x.charAt(0).toUpperCase() + x.slice(1))(t.title.split(": ")[1] ?? t.title)}</p>
              <p className="mt-4 t-lead text-white/70 max-w-2xl">{t.lead}</p>
            </div>
            {/* Obálka projektu v jeho barvách */}
            <div className="relative aspect-[4/3] rounded-[32px] overflow-hidden shadow-[0_40px_80px_-30px_rgba(0,0,0,.6)]" style={{ background: `radial-gradient(ellipse 80% 80% at 80% 0%, rgba(255,255,255,.16), transparent 60%), linear-gradient(150deg, ${brand}, ${deep})` }}>
              <div className="absolute inset-0 grid place-items-center p-12 sm:p-16">
                <Image src={cs.images.logo} alt={`${cs.name}: logo`} width={556} height={256} priority className="w-full max-w-[360px] h-auto drop-shadow-[0_20px_30px_rgba(0,0,0,.25)]" />
              </div>
              <div className="absolute left-6 bottom-6 flex gap-2">
                {cs.colors.map((col) => <span key={col.hex} className="w-6 h-6 rounded-full ring-2 ring-white/30" style={{ background: col.hex }} title={col.name} />)}
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* Fakta + zadání + řešení */}
      <section className="py-20 sm:py-28">
        <Container>

          <div className="grid lg:grid-cols-[0.8fr_1.2fr] gap-12 lg:gap-20">
            <Reveal>
              <Eyebrow>{t.brief.title}</Eyebrow>
              <p className="mt-4 t-h3 font-medium leading-snug">{t.brief.text}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <Eyebrow>{t.solution.title}</Eyebrow>
              <ul className="mt-5 space-y-4">
                {t.solution.points.map((p) => (
                  <li key={p} className="flex gap-3 text-[17px] leading-relaxed">
                    <span className="mt-1 grid w-6 h-6 shrink-0 place-items-center rounded-full bg-ember/10 text-ember"><Check className="w-3.5 h-3.5" strokeWidth={3} /></span>{p}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Mobil */}
      <section className="pb-20 sm:pb-28">
        <Container>
          <div className="relative overflow-hidden rounded-[32px] sm:rounded-[40px] px-5 py-14 sm:p-14 lg:p-20" style={{ background: deep }}>
          <div className="absolute inset-0 bg-grid opacity-40 pointer-events-none" />
          <div className="relative">
          <Reveal className="max-w-2xl text-white">
            <Eyebrow light>{t.mobile.title}</Eyebrow>
            <p className="mt-4 t-h3 font-medium leading-snug">{t.mobile.text}</p>
          </Reveal>
          <div className="mt-12">
            {cs.images.devices ? (<>
              <DevicePreview devices={cs.images.devices} name={cs.name} light />
              <div className="mt-8 text-center">
                <a href={cs.demoUrl} target="_blank" rel="noopener" className="inline-flex items-center gap-1.5 text-sm font-semibold text-white/85 underline decoration-white/30 underline-offset-4 hover:text-white">
                  {locale === "en" ? "Open the live website" : "Otevřít živý web"} <ArrowUpRight className="w-4 h-4" />
                </a>
              </div>
            </>) : (
          <div className="mt-14 grid grid-cols-2 sm:grid-cols-3 gap-5 sm:gap-8 max-w-4xl mx-auto">
              {cs.images.phones.map((src, i) => (
                <Reveal key={src} delay={i * 0.08} className={i === 1 ? "sm:translate-y-10" : i === 2 ? "hidden sm:block" : ""}>
                  <Phone src={src} alt={`${cs.name}: web na mobilu ${i + 1}`} />
                </Reveal>
              ))}
            </div>
            )}
          </div>
          </div>
          </div>
        </Container>
      </section>

      {/* Značka: logo a barvy (bez samolepek) */}
      <section className="py-20 sm:py-28">
        <Container className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <Reveal>
            <Eyebrow>{t.brand.title}</Eyebrow>
            <p className="mt-4 t-lead text-muted">{t.brand.text}</p>
            <div className="mt-8 grid grid-cols-4 gap-3">
              {cs.colors.map((c) => (
                <div key={c.hex}>
                  <div className={`aspect-square rounded-2xl ${c.dark ? "" : "ring-1 ring-ink/10"}`} style={{ background: c.hex }} />
                  <div className="mt-2 text-sm font-semibold">{c.name}</div>
                  <div className="text-xs text-muted">{c.hex}</div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-muted">Písma: {cs.fonts.join(" + ")}</p>
          </Reveal>
          <Reveal delay={0.08} className="grid gap-4">
            <div className="rounded-3xl bg-white border border-ink/10 p-10 sm:p-14 grid place-items-center">
              <Image src={cs.images.logoLight ?? cs.images.logo} alt={`${cs.name}: logo`} width={556} height={256} className="w-3/4 h-auto" />
            </div>
            <div className="rounded-3xl p-10 sm:p-14 grid place-items-center" style={{ background: deep }}>
              <Image src={cs.images.logo} alt={`${cs.name}: logo na tmavém podkladu`} width={556} height={256} className="w-3/4 h-auto" />
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Sítě: napodobený profil na Instagramu a stránka na Facebooku */}
      <section className="py-20 sm:py-28 bg-paper border-y border-ink/10">
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>{t.social.title}</Eyebrow>
            <p className="mt-4 t-lead text-muted">{t.social.text}</p>
          </Reveal>
          <div className="mt-12 grid md:grid-cols-2 lg:grid-cols-3 gap-12 lg:gap-10 items-center">
            {/* Instagram v telefonu */}
            <Reveal>
              <div className="mx-auto w-fit rounded-[40px] bg-[#151517] p-2.5 shadow-[0_30px_60px_-25px_rgba(0,0,0,.5)]">
                <div data-lenis-prevent className="overflow-y-auto overscroll-contain rounded-[32px] bg-white text-[#0f0f0f] text-[13px]" style={{ width: PHONE_W, height: PHONE_H }}>
                  <div className="sticky top-0 z-10 bg-white/95 backdrop-blur px-4 pt-4 pb-2 flex items-center justify-between">
                    <span className="font-semibold text-[15px]">{cs.socialProfile?.handle ?? cs.name}</span>
                    <MoreHorizontal className="w-5 h-5" />
                  </div>
                  <div className="px-4 pt-2 flex items-center gap-3">
                    {cs.images.profile && <span className="p-[3px] rounded-full bg-gradient-to-tr from-[#f9ce34] via-[#ee2a7b] to-[#6228d7]"><Image src={cs.images.profile} alt="" width={160} height={160} className="w-16 h-16 rounded-full ring-2 ring-white" /></span>}
                    <div className="flex-1 grid grid-cols-3 gap-1 text-center [&_div:last-child]:text-[10.5px] [&_div:last-child]:leading-tight">
                      <div><div className="font-semibold">{cs.images.social.length}</div><div className="text-xs">{locale === "en" ? "posts" : "příspěvků"}</div></div>
                      <div><div className="font-semibold">–</div><div className="text-xs">{locale === "en" ? "followers" : "sledujících"}</div></div>
                      <div><div className="font-semibold">–</div><div className="text-xs">{locale === "en" ? "following" : "sleduje"}</div></div>
                    </div>
                  </div>
                  <div className="px-4 pt-3 text-[13px] leading-snug">
                    <div className="font-semibold">{cs.name}</div>
                    {cs.socialProfile && <div className="text-black/50">{cs.socialProfile.category}</div>}
                    {cs.socialProfile?.bio.map((l) => <div key={l}>{l}</div>)}
                  </div>
                  <div className="px-4 pt-3 grid grid-cols-2 gap-1.5 text-[13px] font-semibold">
                    <span className="rounded-lg bg-[#0095f6] text-white text-center py-1.5">{locale === "en" ? "Follow" : "Sledovat"}</span>
                    <span className="rounded-lg bg-black/[0.06] text-center py-1.5">{locale === "en" ? "Message" : "Zpráva"}</span>
                  </div>
                  {cs.socialProfile?.highlights && (
                    <div className="px-4 pt-4 flex gap-4">
                      {cs.socialProfile.highlights.map((h) => (
                        <div key={h.label} className="flex flex-col items-center gap-1">
                          <span className="p-[2px] rounded-full ring-1 ring-black/15"><Image src={h.image} alt="" width={110} height={110} className="w-14 h-14 rounded-full" /></span>
                          <span className="text-[11px]">{h.label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="mt-4 border-t border-black/10 flex justify-around py-2.5 text-black/70"><Grid3X3 className="w-5 h-5" /><Clapperboard className="w-5 h-5 opacity-40" /><UserSquare className="w-5 h-5 opacity-40" /></div>
                  <div className="grid grid-cols-3 gap-0.5">
                    {cs.images.social.map((src, i) => (
                      <Image key={src} src={src} alt={`${cs.name}: příspěvek ${i + 1}`} width={1080} height={1350} sizes="110px" className="w-full h-auto" />
                    ))}
                  </div>
                </div>
              </div>
              <Hint icon={MoveVertical}>{locale === "en" ? "Scroll inside the profile" : "Posouvejte uvnitř profilu"}</Hint>
            </Reveal>
            {/* Stories: přehrávají se samy jako video */}
            {cs.stories && (
              <Reveal delay={0.05}>
                <StoriesPlayer stories={cs.stories} name={cs.name} avatar={cs.images.profile} />
                <Hint icon={MousePointerClick}>{locale === "en" ? "Stories play like a video · tap to switch" : "Stories běží jako video · ťuknutím přepnete"}</Hint>
              </Reveal>
            )}
            {/* Balíček příspěvků (na sobě); po kliknutí galerie v modálu */}
            <Reveal delay={0.08}>
              <PostDeck posts={cs.images.social} name={cs.name} />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Doplňky značky: polep auta, samolepky */}
      <section className="py-20 sm:py-28">
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>{t.print.title}</Eyebrow>
            <p className="mt-4 t-lead text-muted">{t.print.text}</p>
          </Reveal>
          {/* Vizualizace v reálu: fotky vedle sebe, kliknutím se zvětší */}
          {cs.images.photos && (<>
            <p className="mt-10 text-sm text-muted">{locale === "en" ? "Photos are visualisations: the wrap is placed into stock photos, not the company's real vehicles." : "Fotky jsou vizualizace: polep je do nich vložený, auta nejsou skutečná vozidla firmy."}</p>
            <div className="mt-4 grid sm:grid-cols-3 gap-4">
              {cs.images.photos.map((ph, k) => (
                <Reveal key={ph.src} delay={k * 0.06}>
                  <Zoom src={ph.src} alt={ph.alt} w={ph.w} h={ph.h}>
                    <Image src={ph.src} alt={ph.alt} width={ph.w} height={ph.h} sizes="(min-width: 640px) 400px, 100vw" className="w-full aspect-[4/3] object-cover rounded-2xl transition-transform duration-500 group-hover:scale-[1.02]" />
                  </Zoom>
                  <p className="mt-2 text-sm text-muted">{ph.alt}</p>
                </Reveal>
              ))}
            </div>
          </>)}
          {/* Návrhy tiskovin: menší karty v jedné řadě, kliknutím se zobrazí celé */}
          <div className="mt-4 grid sm:grid-cols-3 gap-4">
            {cs.images.print.map((pr, k) => (
              <Reveal key={pr.src} delay={k * 0.06}>
                <Zoom src={pr.src} alt={pr.alt} w={1600} h={600} dark bg={k === 0 ? "#ffffff" : deep}>
                  <div className={`h-40 rounded-2xl p-6 flex items-center justify-center ${k === 0 ? "bg-white border border-ink/10" : ""}`} style={k === 0 ? undefined : { background: deep }}>
                    <Image src={pr.src} alt={pr.alt} width={1200} height={600} className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-105" />
                  </div>
                </Zoom>
                <p className="mt-2 text-sm text-muted">{pr.alt}</p>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Jak jsme přemýšleli */}
      <section className="py-20 sm:py-28 bg-ink text-white">
        <Container>
          <Reveal><h2 className="t-h2">{t.values.title}</h2></Reveal>
          <ol className="mt-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {t.values.items.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.06}>
                <div className="font-display text-4xl font-bold text-ember">0{i + 1}</div>
                <h3 className="mt-3 t-h4">{v.title}</h3>
                <p className="mt-2 text-white/70 leading-relaxed">{v.text}</p>
              </Reveal>
            ))}
          </ol>
        </Container>
      </section>

      {/* Výzva */}
      <section className="py-20 sm:py-28">
        <Container className="text-center max-w-3xl">
          <Reveal>
            <h2 className="t-h2">{t.ctaTitle}</h2>
            <div className="mt-9 flex flex-wrap justify-center gap-3">
              {demo}
              <ButtonLink to={path("contact")} variant="dark">{t.ctaContact} <ArrowRight className="w-4 h-4" /></ButtonLink>
            </div>
            <p className="mt-8 text-sm text-muted">{t.note}</p>
          </Reveal>
        </Container>
      </section>
    </SiteLayout>
  );
}
