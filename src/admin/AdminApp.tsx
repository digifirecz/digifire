import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { Link, NavLink, Navigate, Route, Routes, useNavigate } from "react-router-dom";
import type { Session } from "@supabase/supabase-js";
import {
  LayoutDashboard, Inbox, Users, Briefcase, CheckSquare, StickyNote, Tag, Image, Quote, Building2, HelpCircle, Contact,
  LogOut, Menu, X, ExternalLink, Loader2, ArrowRight, MailCheck,
} from "lucide-react";
import { supabase, supabaseReady } from "../lib/supabase";
import { Logo } from "../components/Logo";
import { sections, contactFields, JOB_STATUSES } from "./schemas";
import { CollectionManager } from "./CollectionManager";
import { useCollection, getSetting, saveSetting, formatPrice, formatDate } from "./data";

const ICONS: Record<string, any> = {
  leads: Inbox, customers: Users, jobs: Briefcase, tasks: CheckSquare, notes: StickyNote, pricing: Tag,
  portfolio: Image, testimonials: Quote, client_logos: Building2, faq: HelpCircle,
};

/* ---------------- Přihlášení (odkaz do e-mailu) ---------------- */
export function LoginPage({ session }: { session: Session | null }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  useEffect(() => { if (session) navigate("/admin"); }, [session, navigate]);

  async function send(e: FormEvent) {
    e.preventDefault();
    setState("sending"); setError("");
    const { error } = await supabase.auth.signInWithOtp({
      email: email.trim(),
      options: { emailRedirectTo: `${window.location.origin}/admin`, shouldCreateUser: true },
    });
    if (error) { setError(error.message); setState("error"); } else setState("sent");
  }

  return (
    <div className="min-h-screen bg-ink text-white flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute inset-0 bg-grid pointer-events-none" />
      <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-ember/20 blur-[140px] pointer-events-none" />
      <div className="relative w-full max-w-sm rounded-[28px] bg-white text-ink p-10 text-center">
        <div className="flex justify-center"><Logo dark /></div>
        <h1 className="mt-6 font-display text-2xl font-bold">digifire Hub</h1>
        {state === "sent" ? (
          <div className="mt-6">
            <MailCheck className="w-10 h-10 text-ember mx-auto" />
            <p className="mt-3 text-muted">Poslali jsme odkaz pro přihlášení na <b className="text-ink">{email}</b>. Otevřete ho v tomto prohlížeči.</p>
          </div>
        ) : (
          <form onSubmit={send} className="mt-6 text-left">
            <label className="block text-sm font-semibold mb-1.5">E-mail správce</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="vas@email.cz"
              className="w-full rounded-xl bg-paper border border-ink/10 px-3.5 py-3 outline-none focus:bg-white focus:border-ember focus:ring-4 focus:ring-ember/10" />
            <button disabled={state === "sending" || !supabaseReady} className="mt-4 w-full inline-flex justify-center items-center gap-2 rounded-full bg-ink text-white py-3.5 font-semibold hover:bg-ember transition-colors disabled:opacity-60">
              {state === "sending" && <Loader2 className="w-4 h-4 animate-spin" />} Poslat přihlašovací odkaz
            </button>
            {!supabaseReady && <p className="mt-3 text-sm text-red-600">Databáze zatím není připojená (chybí nastavení Supabase).</p>}
            {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
          </form>
        )}
        <Link to="/" className="mt-6 inline-block text-sm text-muted hover:text-ink">← Zpět na web</Link>
      </div>
    </div>
  );
}

/* ---------------- Rozvržení ---------------- */
function Layout({ email, children }: { email: string; children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const item = (to: string, label: string, Icon: any, end = false) => (
    <NavLink key={to} to={to} end={end} onClick={() => setOpen(false)}
      className={({ isActive }) => `flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] transition-colors ${isActive ? "bg-white/10 text-white" : "text-white/60 hover:text-white hover:bg-white/5"}`}>
      <Icon className="w-[18px] h-[18px]" />{label}
    </NavLink>
  );
  const nav = (
    <nav className="flex flex-col gap-1">
      {item("/admin", "Přehled", LayoutDashboard, true)}
      <div className="mt-5 mb-1 px-3 text-xs uppercase tracking-wider text-white/35">Firma</div>
      {sections.filter((s) => s.group === "firma").map((s) => item(`/admin/${s.id}`, s.title, ICONS[s.id]))}
      <div className="mt-5 mb-1 px-3 text-xs uppercase tracking-wider text-white/35">Web</div>
      {sections.filter((s) => s.group === "web").map((s) => item(`/admin/${s.id}`, s.title, ICONS[s.id]))}
      {item("/admin/kontakty", "Kontakty a odkazy", Contact)}
    </nav>
  );
  return (
    <div className="min-h-screen bg-paper lg:flex">
      <aside className={`fixed lg:sticky top-0 z-50 h-screen w-64 shrink-0 bg-ink text-white p-4 flex flex-col transition-transform lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <div className="flex items-center justify-between px-2 py-2"><Logo /><button className="lg:hidden p-1" onClick={() => setOpen(false)}><X className="w-5 h-5" /></button></div>
        <div className="mt-6 flex-1 overflow-y-auto">{nav}</div>
        <div className="mt-4 pt-4 border-t border-white/10 space-y-1">
          <a href="/" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/60 hover:text-white"><ExternalLink className="w-4 h-4" />Otevřít web</a>
          <button onClick={() => supabase.auth.signOut()} className="w-full flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm text-white/60 hover:text-white"><LogOut className="w-4 h-4" />Odhlásit ({email})</button>
        </div>
      </aside>
      {open && <div className="fixed inset-0 z-40 bg-ink/40 lg:hidden" onClick={() => setOpen(false)} />}
      <div className="flex-1 min-w-0">
        <header className="lg:hidden sticky top-0 z-30 bg-paper/90 backdrop-blur border-b border-ink/10 px-4 h-14 flex items-center justify-between">
          <button onClick={() => setOpen(true)} className="p-2 -ml-2"><Menu className="w-5 h-5" /></button>
          <span className="font-display font-bold">digifire Hub</span><span className="w-9" />
        </header>
        <main className="p-5 sm:p-8 lg:p-10 max-w-6xl">{children}</main>
      </div>
    </div>
  );
}

/* ---------------- Přehled ---------------- */
function Dashboard() {
  const leads = useCollection("leads", "created_at", "desc");
  const jobs = useCollection("jobs", "date", "desc");
  const tasks = useCollection("tasks", "due");
  const month = new Date().toISOString().slice(0, 7);
  const year = month.slice(0, 4);

  const newLeads = leads.rows.filter((l) => (l.status ?? "new") === "new");
  const openTasks = tasks.rows.filter((t) => !t.done);
  const active = jobs.rows.filter((j) => j.status === "Realizace" || j.status === "Hotovo");
  const sum = (arr: any[]) => arr.reduce((a, j) => a + (Number(j.price) || 0), 0);
  const signedMonth = sum(active.filter((j) => (j.date || "").startsWith(month)));
  const signedYear = sum(active.filter((j) => (j.date || "").startsWith(year)));
  const invoicedYear = sum(jobs.rows.filter((j) => j.invoiced && (j.date || "").startsWith(year)));
  const unpaid = sum(jobs.rows.filter((j) => j.invoiced && !j.paid));

  const card = "rounded-2xl bg-white border border-ink/10 p-5";
  return (
    <div>
      <h1 className="font-display text-3xl font-bold tracking-tight">Přehled</h1>
      <p className="mt-1 text-muted">{new Date().toLocaleDateString("cs-CZ", { weekday: "long", day: "numeric", month: "long" })}</p>

      <div className="mt-8 grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className={card}><div className="text-sm text-muted">Nasmlouváno tento měsíc</div><div className="mt-2 font-display text-2xl font-bold">{formatPrice(signedMonth)}</div></div>
        <div className={card}><div className="text-sm text-muted">Nasmlouváno letos</div><div className="mt-2 font-display text-2xl font-bold">{formatPrice(signedYear)}</div></div>
        <div className={card}><div className="text-sm text-muted">Vyfakturováno letos</div><div className="mt-2 font-display text-2xl font-bold">{formatPrice(invoicedYear)}</div></div>
        <div className={card}><div className="text-sm text-muted">Čeká na zaplacení</div><div className={`mt-2 font-display text-2xl font-bold ${unpaid ? "text-ember" : ""}`}>{formatPrice(unpaid)}</div></div>
      </div>

      <div className="mt-4 grid lg:grid-cols-3 gap-4">
        <div className={card}>
          <div className="flex items-center justify-between"><h2 className="font-display font-bold">Nové poptávky</h2><Link to="/admin/leads" className="text-sm text-ember font-semibold">Vše</Link></div>
          <ul className="mt-4 space-y-3">
            {newLeads.slice(0, 5).map((l) => (
              <li key={l.id} className="text-[15px]"><div className="font-semibold">{l.name}</div><div className="text-sm text-muted">{l.company || l.email} · {formatDate(l.created_at)}</div></li>
            ))}
            {newLeads.length === 0 && <li className="text-muted text-sm">Žádné nové poptávky.</li>}
          </ul>
        </div>
        <div className={card}>
          <div className="flex items-center justify-between"><h2 className="font-display font-bold">Otevřené úkoly</h2><Link to="/admin/tasks" className="text-sm text-ember font-semibold">Vše</Link></div>
          <ul className="mt-4 space-y-3">
            {openTasks.slice(0, 6).map((t) => {
              const late = t.due && t.due < new Date().toISOString().slice(0, 10);
              return <li key={t.id} className="text-[15px] flex justify-between gap-3"><span>{t.title}</span><span className={`text-sm shrink-0 ${late ? "text-red-600 font-semibold" : "text-muted"}`}>{t.due ? formatDate(t.due) : ""}</span></li>;
            })}
            {openTasks.length === 0 && <li className="text-muted text-sm">Vše hotovo 🎉</li>}
          </ul>
        </div>
        <div className={card}>
          <div className="flex items-center justify-between"><h2 className="font-display font-bold">Zakázky podle stavu</h2><Link to="/admin/jobs" className="text-sm text-ember font-semibold">Vše</Link></div>
          <ul className="mt-4 space-y-2.5">
            {JOB_STATUSES.map((st) => {
              const n = jobs.rows.filter((j) => j.status === st).length;
              return <li key={st} className="flex justify-between text-[15px]"><span>{st}</span><span className="font-semibold">{n}</span></li>;
            })}
          </ul>
        </div>
      </div>

      <div className="mt-4 rounded-2xl bg-ink text-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <span>Nová zakázka? Nejdřív založte klienta, pak zakázku a k ní úkoly.</span>
        <Link to="/admin/customers" className="inline-flex items-center gap-2 font-semibold text-ember">Klienti <ArrowRight className="w-4 h-4" /></Link>
      </div>
    </div>
  );
}

/* ---------------- Kontakty a odkazy (jeden dokument) ---------------- */
function ContactSettings() {
  const [data, setData] = useState<Record<string, string>>({});
  const [state, setState] = useState<"loading" | "idle" | "saving" | "saved" | "error">("loading");
  useEffect(() => {
    getSetting("contact")
      .then((d) => { setData(d); setState("idle"); })
      .catch(() => setState("error"));
  }, []);
  async function save(e: FormEvent) {
    e.preventDefault(); setState("saving");
    try { await saveSetting("contact", data); setState("saved"); }
    catch { setState("error"); }
  }
  const input = "w-full rounded-xl bg-paper border border-ink/10 px-3.5 py-2.5 text-[15px] outline-none focus:bg-white focus:border-ember focus:ring-4 focus:ring-ember/10 transition";
  return (
    <div>
      <h1 className="font-display text-3xl font-bold tracking-tight">Kontakty a odkazy</h1>
      <p className="mt-1 text-muted">Zobrazují se v patičce a na stránce Kontakt. Prázdné pole = použije se výchozí hodnota.</p>
      {state === "loading" ? <div className="mt-10 text-muted"><Loader2 className="w-5 h-5 animate-spin" /></div> : (
        <form onSubmit={save} className="mt-6 rounded-2xl bg-white border border-ink/10 p-6 grid sm:grid-cols-2 gap-x-4 gap-y-5 max-w-3xl">
          {contactFields.map((f) => (
            <div key={f.key}>
              <label className="block text-sm font-semibold mb-1.5">{f.label}</label>
              <input className={input} value={data[f.key] ?? ""} placeholder={f.placeholder} onChange={(e) => { setData({ ...data, [f.key]: e.target.value }); setState("idle"); }} />
            </div>
          ))}
          <div className="sm:col-span-2 flex items-center gap-4 pt-2">
            <button disabled={state === "saving"} className="inline-flex items-center gap-2 rounded-full bg-ink text-white px-6 py-2.5 font-semibold hover:bg-ember transition-colors disabled:opacity-60">
              {state === "saving" && <Loader2 className="w-4 h-4 animate-spin" />} Uložit
            </button>
            {state === "saved" && <span className="text-sm text-ember font-semibold">Uloženo, na webu se projeví po obnovení stránky.</span>}
            {state === "error" && <span className="text-sm text-red-600">Nepodařilo se uložit. Zkontrolujte oprávnění v databázi.</span>}
          </div>
        </form>
      )}
    </div>
  );
}

/* ---------------- Admin ---------------- */
export function AdminApp({ session, ready }: { session: Session | null; ready: boolean }) {
  const [allowed, setAllowed] = useState<boolean | null>(null);
  useEffect(() => {
    if (!session) { setAllowed(null); return; }
    supabase.rpc("is_admin").then(({ data }) => setAllowed(Boolean(data)));
  }, [session]);

  if (!ready) return <div className="min-h-screen bg-paper" />;
  if (!session) return <Navigate to="/login" replace />;
  if (allowed === null) return <div className="min-h-screen bg-paper flex items-center justify-center"><Loader2 className="w-6 h-6 animate-spin text-muted" /></div>;
  if (!allowed) return (
    <div className="min-h-screen bg-paper flex items-center justify-center p-6 text-center">
      <div>
        <h1 className="font-display text-2xl font-bold">Nemáte přístup</h1>
        <p className="mt-2 text-muted">Účet {session.user.email} není mezi správci.</p>
        <button onClick={() => supabase.auth.signOut()} className="mt-6 rounded-full bg-ink text-white px-6 py-3 font-semibold">Odhlásit</button>
      </div>
    </div>
  );
  return (
    <Layout email={session.user.email || ""}>
      <Routes>
        <Route index element={<Dashboard />} />
        {sections.map((s) => <Route key={s.id} path={s.id} element={<CollectionManager key={s.id} section={s} />} />)}
        <Route path="kontakty" element={<ContactSettings />} />
        <Route path="*" element={<Navigate to="/admin" replace />} />
      </Routes>
    </Layout>
  );
}
