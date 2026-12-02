"use client";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Loader2, ArrowRight, Check } from "lucide-react";
import { supabase } from "../lib/supabase";
import { SiteLayout } from "../components/Layout";
import { Container, Squiggle, PageHero } from "../components/ui";
import { Jiskra } from "../components/Jiskra";
import { Faq } from "../components/Faq";
import { services, paths } from "../content";
import { useSite } from "../lib/site";

const budgets = ["do 30 tis. Kč", "30–100 tis. Kč", "100–300 tis. Kč", "300 tis. Kč +", "Zatím nevím"];
const steps = [
  { title: "Do 24 hodin se ozveme", text: "E-mailem nebo telefonem, jak vám to vyhovuje." },
  { title: "Krátký online hovor", text: "Zdarma a nezávazně. Ujasníme si cíle a možnosti." },
  { title: "Návrh na míru a pevná cena", text: "Do týdne dostanete plán šitý na vaše potřeby, termín a cenu." },
];

const field = "w-full rounded-xl bg-paper border border-ink/10 px-4 py-3.5 text-[15px] outline-none placeholder:text-ink/35 focus:bg-white focus:border-ember focus:ring-4 focus:ring-ember/10 transition";

function Label({ children, hint, htmlFor }: { children: ReactNode; hint?: string; htmlFor?: string }) {
  return (
    <label htmlFor={htmlFor} className="flex items-baseline justify-between mb-2 text-sm font-semibold">
      <span>{children}</span>
      {hint && <span className="font-normal text-muted">{hint}</span>}
    </label>
  );
}

function Chip({ active, onClick, children }: { active: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active}
      className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-sm font-medium border transition-colors ${active ? "bg-ink border-ink text-white" : "bg-white border-ink/15 text-ink/80 hover:border-ink/40"}`}>
      {active && <Check className="w-3.5 h-3.5" strokeWidth={3} />}{children}
    </button>
  );
}

export default function ContactPage() {
  const { company } = useSite();
  const [stage, setStage] = useState("");
  // Předvyplnění z odkazu /kontakt?typ=start|posilit (stránka zůstává statická)
  useEffect(() => {
    const typ = new URLSearchParams(window.location.search).get("typ");
    if (typ === "posilit") setStage(paths[1].tag);
    else if (typ === "start") setStage(paths[0].tag);
  }, []);
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", budget: "", message: "" });
  const [topics, setTopics] = useState<string[]>([]);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });
  const toggle = (t: string) => setTopics((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));

  async function submit(e: FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      const details = [
        stage && `Fáze: ${stage}`,
        topics.length > 0 && `Služby: ${topics.join(", ")}`,
        form.budget && `Rozpočet: ${form.budget}`,
        form.company && `Firma: ${form.company}`,
        form.phone && `Telefon: ${form.phone}`,
      ].filter(Boolean).join("\n");
      const { error } = await supabase.from("leads").insert({
        name: form.name, email: form.email, phone: form.phone || null, company: form.company || null,
        budget: form.budget || null, stage: stage || null, topics,
        message: details ? `${form.message}\n\n---\n${details}` : form.message,
      });
      if (error) throw error;
      setState("done");
    } catch (err) {
      console.error(err);
      setState("error");
    }
  }

  return (
    <SiteLayout cta={false}>
      <PageHero eyebrow="Kontakt" title={<>Pojďme to <Squiggle>zapálit</Squiggle>.</>} text="Pár vět o projektu stačí. Zbytek doladíme spolu." />
      <section className="py-16 sm:py-24">
        <Container className="grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-16 items-start">
          {/* LEVÝ SLOUPEC */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="lg:sticky lg:top-28">
            <div className="space-y-4">
              <a href={`mailto:${company.email}`} className="group flex items-center gap-4">
                <span className="w-11 h-11 rounded-full bg-white border border-ink/10 flex items-center justify-center group-hover:bg-ember group-hover:border-ember group-hover:text-white transition-colors"><Mail className="w-[18px] h-[18px]" /></span>
                <span><span className="block text-sm text-muted">E-mail</span><span className="font-semibold">{company.email}</span></span>
              </a>
              <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="group flex items-center gap-4">
                <span className="w-11 h-11 rounded-full bg-white border border-ink/10 flex items-center justify-center group-hover:bg-ember group-hover:border-ember group-hover:text-white transition-colors"><Phone className="w-[18px] h-[18px]" /></span>
                <span><span className="block text-sm text-muted">Telefon</span><span className="font-semibold">{company.phone}</span></span>
              </a>
              <div className="flex items-center gap-4">
                <span className="w-11 h-11 rounded-full bg-white border border-ink/10 flex items-center justify-center"><MapPin className="w-[18px] h-[18px]" /></span>
                <span><span className="block text-sm text-muted">Agentura v Brně</span><span className="font-semibold">Online schůzky po celé ČR</span></span>
              </div>
            </div>

            <div className="mt-12 pt-8 border-t border-ink/10">
              <div className="text-sm font-semibold">Co bude dál</div>
              <ol className="mt-5 space-y-5">
                {steps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="w-7 h-7 shrink-0 rounded-full bg-ink text-white text-sm font-semibold flex items-center justify-center">{i + 1}</span>
                    <span><span className="block font-semibold">{s.title}</span><span className="text-muted text-[15px]">{s.text}</span></span>
                  </li>
                ))}
              </ol>
            </div>
          </motion.div>

          {/* FORMULÁŘ */}
          <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}
            className="rounded-[28px] bg-white border border-ink/10 shadow-[0_30px_60px_-40px_rgba(0,0,0,.35)] p-6 sm:p-10">
            {state === "done" ? (
              <div className="py-10 text-center">
                <Jiskra mood="fire" className="w-28 mx-auto" />
                <h2 className="mt-6 t-h3">Zapáleno!</h2>
                <p className="mt-3 text-muted max-w-sm mx-auto">Díky za zprávu. Ozveme se do 24 hodin na <b className="text-ink">{form.email}</b>.</p>
                <Link href="/" className="mt-8 inline-flex items-center gap-2 font-semibold underline underline-offset-4 decoration-ember/50 hover:decoration-ember">Zpět na úvod</Link>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-7">
                <div>
                  <Label>Kde jste?</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {paths.map((p) => (
                      <button type="button" key={p.tag} onClick={() => setStage(stage === p.tag ? "" : p.tag)} aria-pressed={stage === p.tag}
                        className={`text-left rounded-xl border px-4 py-3 transition-colors ${stage === p.tag ? "border-ink bg-ink text-white" : "border-ink/15 hover:border-ink/40"}`}>
                        <span className="block font-semibold">{p.tag}</span>
                        <span className={`block text-sm ${stage === p.tag ? "text-white/65" : "text-muted"}`}>{p.title}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <Label hint="vyberte libovolně">S čím pomůžeme?</Label>
                  <div className="flex flex-wrap gap-2">
                    {[...services.map((s) => s.title), "Jiné"].map((t) => <Chip key={t} active={topics.includes(t)} onClick={() => toggle(t)}>{t}</Chip>)}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div><Label htmlFor="f-name">Jméno</Label><input id="f-name" required autoComplete="name" placeholder="Jan Novák" className={field} value={form.name} onChange={set("name")} /></div>
                  <div><Label htmlFor="f-email">E-mail</Label><input id="f-email" required type="email" autoComplete="email" placeholder="jan@firma.cz" className={field} value={form.email} onChange={set("email")} /></div>
                  <div><Label htmlFor="f-phone" hint="nepovinné">Telefon</Label><input id="f-phone" type="tel" autoComplete="tel" placeholder="+420" className={field} value={form.phone} onChange={set("phone")} /></div>
                  <div><Label htmlFor="f-company" hint="nepovinné">Firma</Label><input id="f-company" autoComplete="organization" placeholder="Název firmy" className={field} value={form.company} onChange={set("company")} /></div>
                </div>

                <div>
                  <Label htmlFor="f-msg">O projektu</Label>
                  <textarea id="f-msg" required rows={5} placeholder="Co potřebujete a do kdy? Pár vět stačí." className={`${field} resize-none`} value={form.message} onChange={set("message")} />
                </div>

                <div>
                  <Label hint="nepovinné">Orientační rozpočet</Label>
                  <div className="flex flex-wrap gap-2">
                    {budgets.map((b) => <Chip key={b} active={form.budget === b} onClick={() => setForm({ ...form, budget: form.budget === b ? "" : b })}>{b}</Chip>)}
                  </div>
                </div>

                {state === "error" && <p className="text-red-600 text-sm">Odeslání se nezdařilo. Zkuste to prosím znovu nebo napište na {company.email}.</p>}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between">
                  <p className="text-xs text-muted max-w-xs">Odesláním souhlasíte se <Link href="/ochrana-osobnich-udaju" className="underline">zpracováním osobních údajů</Link> za účelem odpovědi.</p>
                  <button disabled={state === "sending"} className="group inline-flex items-center justify-center gap-2 bg-ink text-white rounded-full px-7 py-4 font-semibold hover:bg-ember transition-colors disabled:opacity-60">
                    {state === "sending" ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                    Odeslat poptávku
                    {state !== "sending" && <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
                  </button>
                </div>
              </form>
            )}
          </motion.div>
        </Container>
      </section>
      <Faq />
    </SiteLayout>
  );
}
