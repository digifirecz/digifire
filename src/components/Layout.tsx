import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { Menu, X, ArrowRight, Linkedin, Instagram, Mail, Phone } from "lucide-react";
import { Logo } from "./Logo";
import { Container, ButtonLink, Eyebrow } from "./ui";
import { company, services } from "../content";

const navItems = [
  { to: "/sluzby", label: "Služby" },
  { to: "/odvetvi", label: "Odvětví" },
  { to: "/reference", label: "Reference" },
  { to: "/o-nas", label: "O nás" },
  { to: "/kariera", label: "Kariéra" },
];

function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <header className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled || open ? "bg-ink/85 backdrop-blur-xl border-b border-white/10" : "bg-transparent"}`}>
      <Container className={`flex items-center justify-between transition-all ${scrolled ? "h-16" : "h-20"}`}>
        <Link to="/" aria-label="digifire — domů"><Logo /></Link>
        <nav className="hidden lg:flex items-center gap-9">
          {navItems.map((i) => (
            <NavLink key={i.to} to={i.to} className={({ isActive }) => `text-[15px] font-medium transition-colors ${isActive ? "text-white" : "text-white/65 hover:text-white"}`}>
              {i.label}
            </NavLink>
          ))}
        </nav>
        <div className="hidden lg:block">
          <ButtonLink to="/kontakt" variant="light" className="!py-2.5 !px-5 !text-sm">Probrat projekt</ButtonLink>
        </div>
        <button onClick={() => setOpen(!open)} className="lg:hidden p-2 -mr-2 text-white" aria-label="Menu">
          {open ? <X /> : <Menu />}
        </button>
      </Container>
      <AnimatePresence>
        {open && (
          <motion.nav initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="lg:hidden overflow-hidden">
            <Container className="py-6 flex flex-col gap-1">
              {[...navItems, { to: "/kontakt", label: "Kontakt" }].map((i) => (
                <Link key={i.to} to={i.to} className="py-3 text-2xl font-display font-semibold text-white border-b border-white/10 flex justify-between items-center">
                  {i.label} <ArrowRight className="w-5 h-5 text-ember" />
                </Link>
              ))}
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}

export function CtaBand() {
  return (
    <section className="bg-paper py-20 sm:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-[32px] bg-ink text-white px-8 py-16 sm:px-16 sm:py-20">
          <div className="absolute -bottom-40 -right-20 w-[520px] h-[520px] rounded-full bg-ember/40 blur-[120px]" />
          <div className="relative grid lg:grid-cols-[1.4fr_1fr] gap-10 items-end">
            <div>
              <Eyebrow light>Pojďme do toho</Eyebrow>
              <h2 className="mt-5 text-4xl sm:text-6xl font-bold tracking-[-0.04em] leading-[1.02]">
                Máte nápad nebo problém?<br /><span className="text-fire">Zapalme to spolu.</span>
              </h2>
            </div>
            <div className="lg:text-right">
              <p className="text-white/65 text-lg mb-8 lg:ml-auto max-w-md">Ozveme se do 24 hodin a navrhneme úvodní konzultaci zdarma. Bez závazků, bez prodejních triků.</p>
              <ButtonLink to="/kontakt">Domluvit konzultaci</ButtonLink>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-ink text-white pt-20 pb-10">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <Logo />
            <p className="mt-6 text-white/55 max-w-sm leading-relaxed">
              Digitální agentura, která spojuje strategii, design, technologie a AI. Pomáháme firmám v Česku i Evropě růst rychleji a chytřeji.
            </p>
            <div className="mt-8 space-y-2 text-white/80">
              <a href={`mailto:${company.email}`} className="flex items-center gap-3 hover:text-ember"><Mail className="w-4 h-4" />{company.email}</a>
              <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 hover:text-ember"><Phone className="w-4 h-4" />{company.phone}</a>
            </div>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-[0.2em] text-white/40 mb-5">Služby</h4>
            <ul className="space-y-3 text-white/75">
              {services.slice(0, 6).map((s) => <li key={s.slug}><Link to={`/sluzby/${s.slug}`} className="hover:text-ember">{s.title}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-[0.2em] text-white/40 mb-5">&nbsp;</h4>
            <ul className="space-y-3 text-white/75">
              {services.slice(6).map((s) => <li key={s.slug}><Link to={`/sluzby/${s.slug}`} className="hover:text-ember">{s.title}</Link></li>)}
            </ul>
          </div>
          <div>
            <h4 className="text-sm uppercase tracking-[0.2em] text-white/40 mb-5">Společnost</h4>
            <ul className="space-y-3 text-white/75">
              <li><Link to="/o-nas" className="hover:text-ember">O nás</Link></li>
              <li><Link to="/reference" className="hover:text-ember">Reference</Link></li>
              <li><Link to="/odvetvi" className="hover:text-ember">Odvětví</Link></li>
              <li><Link to="/kariera" className="hover:text-ember">Kariéra</Link></li>
              <li><Link to="/kontakt" className="hover:text-ember">Kontakt</Link></li>
            </ul>
            <h4 className="text-sm uppercase tracking-[0.2em] text-white/40 mt-10 mb-4">Kanceláře</h4>
            <p className="text-white/75">{company.offices.map((o) => o.city).join(" · ")}</p>
          </div>
        </div>
        <div className="mt-20 pt-8 border-t border-white/10 flex flex-col sm:flex-row gap-6 justify-between text-sm text-white/40">
          <span>© {new Date().getFullYear()} {company.legal}. Všechna práva vyhrazena.</span>
          <div className="flex items-center gap-6">
            <Link to="/ochrana-osobnich-udaju" className="hover:text-white">Ochrana osobních údajů</Link>
            <a href="#" aria-label="LinkedIn" className="hover:text-white"><Linkedin className="w-4 h-4" /></a>
            <a href="#" aria-label="Instagram" className="hover:text-white"><Instagram className="w-4 h-4" /></a>
          </div>
        </div>
      </Container>
    </footer>
  );
}

export function SiteLayout({ children, cta = true }: { children: ReactNode; cta?: boolean }) {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return (
    <div className="min-h-screen flex flex-col">
      <Nav />
      <main className="flex-1">{children}</main>
      {cta && <CtaBand />}
      <Footer />
    </div>
  );
}
