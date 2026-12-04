"use client";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import Link from "next/link";
import { Mail, Phone, MapPin, Loader2, ArrowRight, Check } from "lucide-react";
import { supabase } from "../lib/supabase";
import { SiteLayout } from "../components/Layout";
import { Container, Squiggle, PageHero } from "../components/ui";
import { Jiskra } from "../components/Jiskra";
import { Faq } from "../components/Faq";
import { CzMap } from "../components/CzMap";
import dynamic from "next/dynamic";
// Mapa Evropy jen pro anglickou verzi (data se stahují jen tam)
const EuMap = dynamic(() => import("../components/EuMap").then((m) => m.EuMap));
import { useSite, useI18n } from "../lib/site";
import { usePhone, PHONE_PLACEHOLDER } from "../lib/phone";
import { track } from "../components/CookieConsent";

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
  const phone = usePhone(company.phone);
  const { locale, c, t: { contact: t }, path } = useI18n();
  const paths = c.paths;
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
        locale !== "cs" && `Jazyk: ${locale.toUpperCase()}`,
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
      // Poptávka do Google Analytics: jen volby z formuláře, žádné osobní údaje
      track("generate_lead", {
        form: "kontakt", language: locale,
        stage: stage || "neuvedeno", services: topics.join(", ").slice(0, 100) || "neuvedeno",
        budget: form.budget || "neuvedeno", has_company: form.company ? "ano" : "ne",
      });
      setState("done");
    } catch (err) {
      console.error(err);
      setState("error");
    }
  }

  return (
    <SiteLayout cta={false}>
      <PageHero eyebrow={t.eyebrow} title={<>{t.title[0]}<Squiggle>{t.title[1]}</Squiggle>{t.title[2]}</>} text={t.text} />
      <section className="py-16 sm:py-24">
        <Container className="grid lg:grid-cols-[0.85fr_1.15fr] gap-12 lg:gap-16 items-start">
          {/* LEVÝ SLOUPEC */}
          <div className="hero-in lg:sticky lg:top-28">
            <div className="space-y-4">
              <a href={`mailto:${company.email}`} className="group flex items-center gap-4">
                <span className="w-11 h-11 rounded-full bg-white border border-ink/10 flex items-center justify-center group-hover:bg-ember group-hover:border-ember group-hover:text-white transition-colors"><Mail className="w-[18px] h-[18px]" /></span>
                <span><span className="block text-sm text-muted">{t.email}</span><span className="font-semibold">{company.email}</span></span>
              </a>
              <a href={phone ? `tel:${phone.replace(/\s/g, "")}` : undefined} className="group flex items-center gap-4">
                <span className="w-11 h-11 rounded-full bg-white border border-ink/10 flex items-center justify-center group-hover:bg-ember group-hover:border-ember group-hover:text-white transition-colors"><Phone className="w-[18px] h-[18px]" /></span>
                <span><span className="block text-sm text-muted">{t.phone}</span><span className="font-semibold">{phone ?? PHONE_PLACEHOLDER}</span></span>
              </a>
              <div className="flex items-center gap-4">
                <span className="w-11 h-11 rounded-full bg-white border border-ink/10 flex items-center justify-center"><MapPin className="w-[18px] h-[18px]" /></span>
                <span><span className="block text-sm text-muted">{t.placeTitle}</span><span className="font-semibold">{t.placeText}</span></span>
              </div>
            </div>

            {locale === "en" ? <EuMap className="mt-10" /> : <CzMap className="mt-10" />}

            <div className="mt-12 pt-8 border-t border-ink/10">
              <div className="text-sm font-semibold">{t.next}</div>
              <ol className="mt-5 space-y-5">
                {t.steps.map((s, i) => (
                  <li key={s.title} className="flex gap-4">
                    <span className="w-7 h-7 shrink-0 rounded-full bg-ink text-white text-sm font-semibold flex items-center justify-center">{i + 1}</span>
                    <span><span className="block font-semibold">{s.title}</span><span className="text-muted text-[15px]">{s.text}</span></span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Identifikace podnikatele (§ 435 OZ) */}
            <div className="mt-12 pt-8 border-t border-ink/10 text-sm text-muted leading-relaxed">
              <div className="font-semibold text-ink">{t.billing}</div>
              <p className="mt-2">{company.legal}<br />{t.registry}</p>
            </div>
          </div>

          {/* FORMULÁŘ */}
          <div style={{ animationDelay: "0.1s" }}
            className="hero-in rounded-[28px] bg-white border border-ink/10 shadow-[0_30px_60px_-40px_rgba(0,0,0,.35)] p-6 sm:p-10">
            {state === "done" ? (
              <div className="py-10 text-center">
                <Jiskra mood="fire" className="w-28 mx-auto" />
                <h2 className="mt-6 t-h3">{t.doneTitle}</h2>
                <p className="mt-3 text-muted max-w-sm mx-auto">{t.doneText} <b className="text-ink">{form.email}</b>.</p>
                <Link href={path("home")} className="mt-8 inline-flex items-center gap-2 font-semibold underline underline-offset-4 decoration-ember/50 hover:decoration-ember">{t.backHome}</Link>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-7">
                <div>
                  <Label>{t.stage}</Label>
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
                  <Label hint={t.topicsHint}>{t.topics}</Label>
                  <div className="flex flex-wrap gap-2">
                    {[...c.services.map((s) => s.title), t.other].map((t) => <Chip key={t} active={topics.includes(t)} onClick={() => toggle(t)}>{t}</Chip>)}
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div><Label htmlFor="f-name">{t.name}</Label><input id="f-name" required autoComplete="name" placeholder={t.namePh} className={field} value={form.name} onChange={set("name")} /></div>
                  <div><Label htmlFor="f-email">{t.email}</Label><input id="f-email" required type="email" autoComplete="email" placeholder={t.emailPh} className={field} value={form.email} onChange={set("email")} /></div>
                  <div><Label htmlFor="f-phone" hint={t.optional}>{t.phone}</Label><input id="f-phone" type="tel" autoComplete="tel" placeholder="+420" className={field} value={form.phone} onChange={set("phone")} /></div>
                  <div><Label htmlFor="f-company" hint={t.optional}>{t.company}</Label><input id="f-company" autoComplete="organization" placeholder={t.companyPh} className={field} value={form.company} onChange={set("company")} /></div>
                </div>

                <div>
                  <Label htmlFor="f-msg">{t.message}</Label>
                  <textarea id="f-msg" required rows={5} placeholder={t.messagePh} className={`${field} resize-none`} value={form.message} onChange={set("message")} />
                </div>

                <div>
                  <Label hint={t.optional}>{t.budget}</Label>
                  <div className="flex flex-wrap gap-2">
                    {t.budgets.map((b) => <Chip key={b} active={form.budget === b} onClick={() => setForm({ ...form, budget: form.budget === b ? "" : b })}>{b}</Chip>)}
                  </div>
                </div>

                {state === "error" && <p className="text-red-600 text-sm">{t.error} {company.email}.</p>}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between">
                  <p className="text-xs text-muted max-w-xs">{t.consent[0]}<Link href={path("privacy")} className="underline">{t.consent[1]}</Link>{t.consent[2]}</p>
                  <button disabled={state === "sending"} className="group inline-flex items-center justify-center gap-2 bg-ink text-white rounded-full px-7 py-4 font-semibold hover:bg-ember transition-colors disabled:opacity-60">
                    {state === "sending" ? <Loader2 className="w-4 h-4 animate-spin" /> : null}
                    {t.submit}
                    {state !== "sending" && <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />}
                  </button>
                </div>
              </form>
            )}
          </div>
        </Container>
      </section>
      <Faq />
    </SiteLayout>
  );
}
