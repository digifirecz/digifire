import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { addDoc, collection } from "firebase/firestore";
import { CheckCircle2, Mail, Phone, MapPin, Loader2 } from "lucide-react";
import { db } from "../firebase";
import { SiteLayout } from "../components/Layout";
import { Container, Eyebrow, Reveal, PageHero } from "../components/ui";
import { company, services } from "../content";

const budgets = ["do 250 tis. Kč", "250 tis. – 1 mil. Kč", "1 – 5 mil. Kč", "5 mil. Kč +", "Zatím nevím"];

const input = "w-full rounded-2xl bg-white border border-ink/15 px-5 py-4 outline-none focus:border-ember focus:ring-4 focus:ring-ember/10 transition";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", company: "", budget: "", message: "" });
  const [topics, setTopics] = useState<string[]>([]);
  const [consent, setConsent] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm({ ...form, [k]: e.target.value });
  const toggle = (t: string) => setTopics((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));

  async function submit(e: FormEvent) {
    e.preventDefault();
    setState("sending");
    try {
      const details = [
        form.company && `Společnost: ${form.company}`,
        form.phone && `Telefon: ${form.phone}`,
        form.budget && `Rozpočet: ${form.budget}`,
        topics.length > 0 && `Služby: ${topics.join(", ")}`,
      ].filter(Boolean).join("\n");
      await addDoc(collection(db, "leads"), {
        ...form,
        topics,
        message: details ? `${form.message}\n\n---\n${details}` : form.message,
        status: "new",
        createdAt: new Date().toISOString(),
      });
      setState("done");
    } catch (err) {
      console.error(err);
      setState("error");
    }
  }

  return (
    <SiteLayout cta={false}>
      <PageHero
        eyebrow="Kontakt"
        title={<>Pojďme si <span className="text-fire">promluvit</span>.</>}
        text="Napište nám, s čím potřebujete pomoct. Ozveme se do 24 hodin a navrhneme úvodní konzultaci zdarma."
      />
      <section className="py-20 sm:py-28">
        <Container className="grid lg:grid-cols-[1fr_1.6fr] gap-16">
          <Reveal className="space-y-10">
            <div>
              <Eyebrow>Přímý kontakt</Eyebrow>
              <div className="mt-6 space-y-4 text-lg">
                <a href={`mailto:${company.email}`} className="flex items-center gap-3 hover:text-ember"><Mail className="w-5 h-5 text-ember" />{company.email}</a>
                <a href={`tel:${company.phone.replace(/\s/g, "")}`} className="flex items-center gap-3 hover:text-ember"><Phone className="w-5 h-5 text-ember" />{company.phone}</a>
              </div>
            </div>
            <div>
              <Eyebrow>Kanceláře</Eyebrow>
              <div className="mt-6 space-y-5">
                {company.offices.map((o) => (
                  <div key={o.city} className="flex gap-3">
                    <MapPin className="w-5 h-5 text-ember mt-1" />
                    <div><div className="font-semibold">{o.city}</div><div className="text-muted">{o.address} · {o.note}</div></div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-3xl bg-sand p-8">
              <h3 className="text-xl font-semibold">Co se stane dál?</h3>
              <ol className="mt-4 space-y-3 text-muted">
                <li><b className="text-ink">1.</b> Ozveme se do 24 hodin.</li>
                <li><b className="text-ink">2.</b> 45min online konzultace se seniorním konzultantem.</li>
                <li><b className="text-ink">3.</b> Do týdne pošleme návrh řešení a odhad.</li>
              </ol>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            {state === "done" ? (
              <div className="rounded-3xl bg-white border border-ink/10 p-12 text-center">
                <CheckCircle2 className="w-14 h-14 text-ember mx-auto" />
                <h2 className="mt-6 text-3xl font-bold tracking-tight">Děkujeme, máme to!</h2>
                <p className="mt-3 text-muted">Ozveme se vám do 24 hodin na {form.email}.</p>
              </div>
            ) : (
              <form onSubmit={submit} className="space-y-6">
                <div>
                  <label className="block font-semibold mb-3">S čím můžeme pomoci?</label>
                  <div className="flex flex-wrap gap-2">
                    {services.map((s) => (
                      <button type="button" key={s.slug} onClick={() => toggle(s.title)} className={`px-4 py-2 rounded-full text-sm border transition ${topics.includes(s.title) ? "bg-ember border-ember text-white" : "border-ink/15 hover:border-ink/40 bg-white"}`}>
                        {s.title}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-4">
                  <input required placeholder="Jméno a příjmení *" className={input} value={form.name} onChange={set("name")} />
                  <input required type="email" placeholder="Pracovní e-mail *" className={input} value={form.email} onChange={set("email")} />
                  <input placeholder="Telefon" className={input} value={form.phone} onChange={set("phone")} />
                  <input placeholder="Společnost" className={input} value={form.company} onChange={set("company")} />
                </div>
                <select className={input} value={form.budget} onChange={set("budget")}>
                  <option value="">Orientační rozpočet</option>
                  {budgets.map((b) => <option key={b}>{b}</option>)}
                </select>
                <textarea required rows={6} placeholder="Popište stručně svůj projekt nebo problém *" className={input} value={form.message} onChange={set("message")} />
                <label className="flex gap-3 text-sm text-muted">
                  <input required type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 accent-[#FF4D00]" />
                  <span>Souhlasím se zpracováním osobních údajů za účelem odpovědi na poptávku. <Link to="/ochrana-osobnich-udaju" className="underline">Více informací</Link></span>
                </label>
                {state === "error" && <p className="text-red-600 text-sm">Odeslání se nezdařilo. Zkuste to prosím znovu nebo nám napište na {company.email}.</p>}
                <button disabled={state === "sending"} className="inline-flex items-center gap-2 bg-ember text-white rounded-full px-8 py-4 font-semibold hover:bg-[#e64500] fire-glow disabled:opacity-60">
                  {state === "sending" && <Loader2 className="w-4 h-4 animate-spin" />}
                  Odeslat poptávku
                </button>
              </form>
            )}
          </Reveal>
        </Container>
      </section>
    </SiteLayout>
  );
}
