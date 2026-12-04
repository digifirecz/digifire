"use client";
import { useEffect, useState, type ReactNode } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { ArrowUpRight, Facebook, Instagram, Linkedin, Youtube, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { Container, Eyebrow, Reveal } from "./ui";
import { SmoothScroll, rememberScrollFor } from "./fx";
import { CookieConsent, analyticsEnabled, openCookieSettings } from "./CookieConsent";
import { useSite, useI18n } from "../lib/site";
import { usePhone, PHONE_PLACEHOLDER } from "../lib/phone";
import { translatePath, type PageKey } from "../i18n";

const NAV: { key: PageKey; label: "services" | "portfolio" | "contact" }[] = [
  { key: "services", label: "services" },
  { key: "portfolio", label: "portfolio" },
  { key: "contact", label: "contact" },
];

/** Přepínač jazyků: odkaz na stejnou stránku v druhém jazyce.
 *  Po kliknutí nejdřív plynule přejede podklad na zvolený jazyk, pak se přepne obsah (bez načítání stránky). */
function LangSwitch({ onDark }: { onDark: boolean }) {
  const { locale, t } = useI18n();
  const pathname = usePathname();
  const router = useRouter();
  const [shown, setShown] = useState(locale);
  useEffect(() => setShown(locale), [locale]);
  const go = (l: typeof locale) => (e: React.MouseEvent) => {
    e.preventDefault();
    if (l === shown) return;
    setShown(l);
    const to = translatePath(pathname, l);
    setTimeout(() => { rememberScrollFor(to); router.push(to, { scroll: false }); }, 280);
  };
  const ease = "duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none";
  const idle = onDark ? "text-white/60 hover:text-white" : "text-ink/50 hover:text-ink";
  return (
    <div className={`relative grid grid-cols-2 rounded-full border p-0.5 ${onDark ? "border-white/20" : "border-ink/15"}`} role="group" aria-label={t.nav.language}>
      <span aria-hidden className={`absolute top-0.5 bottom-0.5 left-0.5 w-[calc(50%-2px)] rounded-full transition-[translate,background-color] ${ease} ${onDark ? "bg-white" : "bg-ink"} ${shown === "en" ? "translate-x-full" : ""}`} />
      {(["cs", "en"] as const).map((l) => (
        <Link key={l} href={translatePath(pathname, l)} hrefLang={l} lang={l} scroll={false} onClick={go(l)} aria-current={l === locale ? "true" : undefined}
          className={`relative px-2.5 py-1 text-center rounded-full text-xs font-semibold transition-colors ${ease} ${shown === l ? (onDark ? "text-ink" : "text-white") : idle}`}>
          {l === "cs" ? "CZ" : "EN"}
        </Link>
      ))}
    </div>
  );
}

function Nav() {
  const { company } = useSite();
  const { t, path } = useI18n();
  const navItems = NAV.map((n) => ({ to: path(n.key), label: t.nav[n.label] }));
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { setOpen(false); }, [pathname]);
  // Všechny stránky začínají tmavým úvodem → navigace je bílá, dokud se neodscrolluje.
  const onDark = !scrolled && !open;
  useEffect(() => { document.documentElement.style.overflow = open ? "hidden" : ""; }, [open]);

  return (
    <>
      <header className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${scrolled || open ? "bg-paper md:bg-paper/90 md:backdrop-blur-md border-b border-ink/10" : ""}`}>
        <Container className="relative flex items-center justify-between h-[72px]">
          <Link href={path("home")} aria-label={t.nav.home}><Logo dark={!onDark} /></Link>
          <nav className="hidden md:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
            {navItems.map((i) => (
              <Link key={i.to} href={i.to} aria-current={pathname.startsWith(i.to) ? "page" : undefined} className={`text-[15px] font-medium transition-colors ${onDark ? (pathname.startsWith(i.to) ? "text-white" : "text-white/70 hover:text-white") : (pathname.startsWith(i.to) ? "text-ink" : "text-ink/60 hover:text-ink")}`}>
                {i.label}
              </Link>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <LangSwitch onDark={onDark} />
            <button onClick={() => setOpen(!open)} className={`md:hidden w-11 h-11 rounded-full border flex flex-col items-center justify-center gap-1.5 ${onDark ? "border-white/25" : "border-ink/15"}`} aria-label={t.nav.menu}>
              <span className={`block h-0.5 w-5 transition-transform ${onDark ? "bg-white" : "bg-ink"} ${open ? "translate-y-1 rotate-45" : ""}`} />
              <span className={`block h-0.5 w-5 transition-transform ${onDark ? "bg-white" : "bg-ink"} ${open ? "-translate-y-1 -rotate-45" : ""}`} />
            </button>
          </div>
        </Container>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-40 bg-paper pt-28 px-6 flex flex-col">
            {navItems.map((i, idx) => (
              <motion.div key={i.to} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 + idx * 0.05 }}>
                <Link href={i.to} className="block py-4 border-b border-ink/10 t-h2">{i.label}</Link>
              </motion.div>
            ))}
            <div className="mt-auto pb-10 text-muted text-sm">{company.email} · {company.city}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/** Plný závěr úvodní stránky: „S čím přicházíte?“ se dvěma cestami. Plynule přechází do patičky. */
export function CtaPaths() {
  const { c, t, path } = useI18n();
  return (
    <section className="relative overflow-hidden bg-ink text-white pt-20 sm:pt-28 pb-16 sm:pb-20">
      <div className="absolute inset-0 pointer-events-none [mask-image:linear-gradient(to_bottom,black_45%,transparent)]"><div className="absolute inset-0 bg-grid" /></div>
      <div className="absolute -top-40 -right-40 w-[700px] h-[600px] glow [--a:.20] pointer-events-none" />
      <Container className="relative">
        <Reveal className="max-w-3xl">
          <Eyebrow light>{t.cta.pathsEyebrow}</Eyebrow>
          <h2 className="mt-3 t-h2">{t.cta.pathsTitle}</h2>
        </Reveal>
        <div className="mt-10 grid md:grid-cols-2 gap-5">
          {c.paths.map((p, i) => {
            const fire = i === 0;
            return (
              <Reveal key={p.tag} delay={i * 0.08}>
                <div className={`flex flex-col h-full rounded-[28px] p-8 sm:p-10 text-ink ${fire ? "bg-sand" : "bg-white"}`}>
                  <span className={`self-start rounded-full px-3.5 py-1 text-sm font-semibold ${fire ? "bg-ember/10 text-ember" : "bg-ink/5"}`}>{p.tag}</span>
                  <h3 className="mt-7 t-h3 sm:text-4xl">{p.title}</h3>
                  <p className="mt-3 t-lead flex-1 text-muted">{p.text}</p>
                  <Link href={`${path("contact")}?typ=${fire ? "start" : "posilit"}`} className={`mt-9 self-start inline-flex items-center gap-2 rounded-full px-6 py-3.5 font-semibold transition-colors duration-300 ease-out ${fire ? "bg-ember text-white hover:bg-ink" : "bg-ink text-white hover:bg-ember"}`}>
                    {p.cta} <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
        <p className="mt-10 text-center text-white/60">
          {t.cta.unsure}{" "}
          <Link href={path("contact")} className="group inline-flex items-center gap-1 font-semibold text-white underline underline-offset-4 decoration-ember hover:text-ember">
            {t.cta.writeUs} <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </p>
      </Container>
    </section>
  );
}

/** Krátký závěr podstránek: jeden řádek s výzvou nad patičkou. */
export function CtaBand() {
  const { t, path } = useI18n();
  return (
    <section className="bg-ink text-white pt-16 sm:pt-20 pb-10">
      <Container>
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 pb-12 border-b border-white/10">
          <h2 className="t-h2">{t.cta.bandTitle} <span className="text-ember">{t.cta.bandAccent}</span></h2>
          <Link href={path("contact")} className="group shrink-0 self-start md:self-auto inline-flex items-center gap-2 rounded-full bg-ember text-white px-6 py-3.5 font-semibold hover:bg-[#e64500] transition-colors duration-300 ease-out">
            {t.cta.ignite} <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </Container>
    </section>
  );
}

function Footer({ flush }: { flush: boolean }) {
  const { company } = useSite();
  const phone = usePhone(company.phone);
  const { t, path } = useI18n();
  const socials = [
    { I: Facebook, label: "Facebook", href: company.social.facebook },
    { I: Instagram, label: "Instagram", href: company.social.instagram },
    { I: Linkedin, label: "LinkedIn", href: company.social.linkedin },
    { I: Youtube, label: "YouTube", href: company.social.youtube },
  ].filter((x) => x.href);
  return (
    <footer className={`bg-ink text-white pb-8 ${flush ? "pt-6" : "pt-16"}`}>
      <Container>
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
          <div>
            <Logo />
            <p className="mt-1 font-hand text-[1.7rem] leading-none text-ember">{company.tagline}</p>
            <p className="mt-3 flex items-center gap-2 text-sm text-white/50"><MapPin className="w-3.5 h-3.5" />{company.address} · {company.area}</p>
          </div>
          <div className="flex flex-col md:items-end gap-4">
            <div className="flex flex-col md:items-end gap-2.5 text-white/85">
              <a href={`mailto:${company.email}`} className="flex items-center gap-2.5 hover:text-ember transition-colors"><Mail className="w-4 h-4" />{company.email}</a>
              <a href={phone ? `tel:${phone.replace(/\s/g, "")}` : undefined} className="flex items-center gap-2.5 hover:text-ember transition-colors"><Phone className="w-4 h-4" />{phone ?? PHONE_PLACEHOLDER}</a>
            </div>
            <div className="flex gap-3">
              {socials.map(({ I, label, href }) => (
                <a key={label} href={href} target="_blank" rel="noopener noreferrer" aria-label={label}
                  className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center hover:bg-ember hover:border-ember transition-colors">
                  <I className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row gap-3 justify-between text-sm text-white/40">
          <span>© {new Date().getFullYear()} {company.name}</span>
          <span className="flex gap-5">
            {analyticsEnabled && <button onClick={openCookieSettings} className="hover:text-white transition-colors">{t.cookies.settings}</button>}
            <Link href={path("privacy")} className="hover:text-white transition-colors">{t.footer.privacy}</Link>
          </span>
        </div>
      </Container>
    </footer>
  );
}

export function SiteLayout({ children, cta = "short" }: { children: ReactNode; cta?: "full" | "short" | false }) {
  useEffect(() => {
    const { hash } = window.location;
    if (!hash) return;
    const el = document.querySelector(hash);
    if (el) setTimeout(() => el.scrollIntoView({ behavior: "smooth" }), 50);
  }, []);
  return (
    <div className="min-h-screen flex flex-col">
      <SmoothScroll />
      <Nav />
      <main className="flex-1">{children}</main>
      {cta === "full" && <CtaPaths />}
      {cta === "short" && <CtaBand />}
      <Footer flush={!!cta} />
      <CookieConsent />
    </div>
  );
}
