import { useMemo, useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Plus, Search, X, Pencil, Trash2, Check, Loader2 } from "lucide-react";
import type { Field, Section } from "./schemas";
import { useCollection, createRow, updateRow, deleteRow, formatDate, formatPrice, type Row } from "./data";

const input = "w-full rounded-xl bg-paper border border-ink/10 px-3.5 py-2.5 text-[15px] outline-none focus:bg-white focus:border-ember focus:ring-4 focus:ring-ember/10 transition";

const LEAD_LABELS: Record<string, string> = { new: "Nová", contacted: "Kontaktováno", closed: "Uzavřeno" };

/** Hodnota buňky v seznamu podle typu pole. */
function Cell({ f, value, refRows }: { f?: Field; value: any; refRows: Record<string, Row[]> }) {
  if (!f) return <span>{value ? formatDate(value) : "—"}</span>; // createdAt / updatedAt
  if (f.type === "checkbox") return value ? <Check className="w-4 h-4 text-ember" /> : <span className="text-muted">—</span>;
  if (f.type === "number" && f.key === "price") return <span>{formatPrice(value)}</span>;
  if (f.type === "date") return <span>{formatDate(value)}</span>;
  if (f.type === "list") return <span>{Array.isArray(value) ? value.join(", ") : "—"}</span>;
  if (f.type === "ref") {
    const r = refRows[f.ref!]?.find((x) => x.id === value);
    return <span>{r ? r[f.refLabel || "name"] : "—"}</span>;
  }
  if (f.key === "status" && LEAD_LABELS[value]) return <Badge>{LEAD_LABELS[value]}</Badge>;
  if (f.key === "status" || f.key === "kind" || f.key === "priority") return value ? <Badge>{value}</Badge> : <span className="text-muted">—</span>;
  return <span className="line-clamp-1">{value === undefined || value === "" ? "—" : String(value)}</span>;
}

function Badge({ children }: { children: string }) {
  const hot = ["Nová", "Poptávka", "Vysoká", "Realizace"].includes(children);
  const done = ["Hotovo", "Uzavřeno", "klient"].includes(children);
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-semibold ${hot ? "bg-ember/10 text-ember" : done ? "bg-ink text-white" : "bg-ink/5 text-ink/70"}`}>{children}</span>;
}

/** Jedno pole formuláře. */
function FieldInput({ f, value, onChange, refRows }: { f: Field; value: any; onChange: (v: any) => void; refRows: Record<string, Row[]> }) {
  switch (f.type) {
    case "textarea": return <textarea rows={5} className={`${input} resize-y`} value={value ?? ""} placeholder={f.placeholder} onChange={(e) => onChange(e.target.value)} required={f.required} />;
    case "number": return <input type="number" className={input} value={value ?? ""} placeholder={f.placeholder} onChange={(e) => onChange(e.target.value === "" ? "" : Number(e.target.value))} required={f.required} />;
    case "date": return <input type="date" className={input} value={value ?? ""} onChange={(e) => onChange(e.target.value)} required={f.required} />;
    case "checkbox": return (
      <label className="inline-flex items-center gap-2.5 py-2.5 cursor-pointer">
        <input type="checkbox" checked={!!value} onChange={(e) => onChange(e.target.checked)} className="w-5 h-5 accent-[#FF4D00]" />
        <span className="text-[15px]">Ano</span>
      </label>
    );
    case "select": return (
      <select className={input} value={value ?? ""} onChange={(e) => onChange(e.target.value)} required={f.required}>
        <option value="">— vyberte —</option>
        {f.options!.map((o) => <option key={o} value={o}>{LEAD_LABELS[o] || o}</option>)}
      </select>
    );
    case "ref": return (
      <select className={input} value={value ?? ""} onChange={(e) => onChange(e.target.value)}>
        <option value="">— žádný —</option>
        {(refRows[f.ref!] || []).map((r) => <option key={r.id} value={r.id}>{r[f.refLabel || "name"]}</option>)}
      </select>
    );
    case "list": return <input className={input} value={Array.isArray(value) ? value.join(", ") : value ?? ""} placeholder={f.placeholder} onChange={(e) => onChange(e.target.value)} />;
    default: return <input type={f.type === "url" ? "text" : "text"} className={input} value={value ?? ""} placeholder={f.placeholder} onChange={(e) => onChange(e.target.value)} required={f.required} />;
  }
}

/** Univerzální správa jedné kolekce: seznam, hledání, přidání, úprava, smazání. */
export function CollectionManager({ section }: { section: Section }) {
  const { rows, loading, error, reload } = useCollection(section.id, section.sortBy, section.sortDir);
  const refNames = [...new Set(section.fields.filter((f) => f.type === "ref").map((f) => f.ref!))];
  const ref1 = useCollection(refNames[0] || null);
  const refRows: Record<string, Row[]> = refNames[0] ? { [refNames[0]]: ref1.rows } : {};

  const [q, setQ] = useState("");
  const [editing, setEditing] = useState<Row | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [confirmDel, setConfirmDel] = useState(false);
  const [formError, setFormError] = useState("");

  const filtered = useMemo(() => {
    if (!q.trim()) return rows;
    const t = q.toLowerCase();
    return rows.filter((r) => Object.values(r).some((v) => String(v ?? "").toLowerCase().includes(t)));
  }, [rows, q]);

  const fieldByKey = (k: string) => section.fields.find((f) => f.key === k);
  const colLabel = (k: string) => fieldByKey(k)?.label || (k === "created_at" ? "Přijato" : k === "updated_at" ? "Upraveno" : k);

  function open(row?: Row) {
    setFormError(""); setConfirmDel(false);
    if (row) { setEditing({ ...row }); setIsNew(false); }
    else { setEditing({ id: "" }); setIsNew(true); }
  }

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!editing) return;
    setSaving(true); setFormError("");
    const data: Record<string, any> = {};
    for (const f of section.fields) {
      let v = editing[f.key];
      if (f.type === "list" && typeof v === "string") v = v.split(",").map((x) => x.trim()).filter(Boolean);
      if (v !== undefined) data[f.key] = v;
    }
    try {
      if (isNew) await createRow(section.id, data);
      else await updateRow(section.id, editing.id, data);
      setEditing(null);
      reload();
    } catch (err: any) {
      setFormError(err?.message || "Uložení se nezdařilo.");
    }
    setSaving(false);
  }

  async function remove() {
    if (!editing || isNew) return;
    setSaving(true);
    try { await deleteRow(section.id, editing.id); setEditing(null); reload(); }
    catch (err: any) { setFormError(err?.message || "Smazání se nezdařilo."); }
    setSaving(false);
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold tracking-tight">{section.title}</h1>
          <p className="mt-1 text-muted">{section.description}</p>
        </div>
        {!section.readonly && (
          <button onClick={() => open()} className="shrink-0 inline-flex items-center gap-2 rounded-full bg-ink text-white px-5 py-2.5 font-semibold hover:bg-ember transition-colors">
            <Plus className="w-4 h-4" /> Přidat {section.addLabel}
          </button>
        )}
      </div>

      <div className="mt-6 relative max-w-sm">
        <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Hledat…" className={`${input} pl-10 bg-white`} />
      </div>

      {error && <p className="mt-4 text-sm text-red-600">Chyba při načítání: {error}</p>}

      <div className="mt-5 rounded-2xl bg-white border border-ink/10 overflow-hidden">
        {loading ? (
          <div className="p-10 flex justify-center text-muted"><Loader2 className="w-5 h-5 animate-spin" /></div>
        ) : filtered.length === 0 ? (
          <div className="p-10 text-center text-muted">
            {rows.length === 0 ? `Zatím tu nic není.${section.readonly ? "" : " Začněte tlačítkem „Přidat“."}` : "Nic nenalezeno."}
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-[15px]">
              <thead>
                <tr className="text-left text-sm text-muted border-b border-ink/10">
                  {section.columns.map((c) => <th key={c} className="px-5 py-3 font-medium whitespace-nowrap">{colLabel(c)}</th>)}
                  <th className="w-12" />
                </tr>
              </thead>
              <tbody>
                {filtered.map((r) => (
                  <tr key={r.id} onClick={() => open(r)} className="border-b border-ink/5 last:border-0 hover:bg-paper cursor-pointer">
                    {section.columns.map((c, i) => (
                      <td key={c} className={`px-5 py-3.5 align-top ${i === 0 ? "font-semibold" : ""} max-w-[280px]`}>
                        <Cell f={fieldByKey(c)} value={r[c]} refRows={refRows} />
                      </td>
                    ))}
                    <td className="px-3 text-muted"><Pencil className="w-4 h-4" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Formulář v postranním panelu */}
      <AnimatePresence>
        {editing && (
          <motion.div className="fixed inset-0 z-[60] flex justify-end bg-ink/40" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setEditing(null)}>
            <motion.form onSubmit={save} onClick={(e) => e.stopPropagation()}
              initial={{ x: 40, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 40, opacity: 0 }} transition={{ duration: 0.25 }}
              className="w-full max-w-xl h-full bg-white shadow-2xl flex flex-col">
              <div className="flex items-center justify-between px-6 py-5 border-b border-ink/10">
                <h2 className="font-display text-xl font-bold">{isNew ? section.newTitle : section.readonly ? `Detail: ${section.singular}` : `Upravit: ${section.singular}`}</h2>
                <button type="button" onClick={() => setEditing(null)} className="p-2 rounded-full hover:bg-paper" aria-label="Zavřít"><X className="w-5 h-5" /></button>
              </div>
              <div className="flex-1 overflow-y-auto px-6 py-6 grid sm:grid-cols-2 gap-x-4 gap-y-5 content-start">
                {section.fields.map((f) => (
                  <div key={f.key} className={f.wide || f.type === "textarea" ? "sm:col-span-2" : ""}>
                    <label className="flex justify-between text-sm font-semibold mb-1.5">
                      <span>{f.label}{f.required && <span className="text-ember"> *</span>}</span>
                      {f.hint && <span className="font-normal text-muted">{f.hint}</span>}
                    </label>
                    {section.readonly && f.key !== "status" ? (
                      <div className="text-[15px] whitespace-pre-line">{editing[f.key] || "—"}</div>
                    ) : (
                      <FieldInput f={f} value={editing[f.key]} refRows={refRows} onChange={(v) => setEditing({ ...editing, [f.key]: v })} />
                    )}
                  </div>
                ))}
              </div>
              {formError && <p className="px-6 pb-2 text-sm text-red-600">{formError}</p>}
              <div className="px-6 py-4 border-t border-ink/10 flex items-center justify-between gap-3">
                {!isNew ? (
                  confirmDel ? (
                    <div className="flex items-center gap-2 text-sm">
                      <span>Opravdu smazat?</span>
                      <button type="button" onClick={remove} className="rounded-full bg-red-600 text-white px-3 py-1.5 font-semibold">Smazat</button>
                      <button type="button" onClick={() => setConfirmDel(false)} className="px-2 py-1.5 text-muted">Zpět</button>
                    </div>
                  ) : (
                    <button type="button" onClick={() => setConfirmDel(true)} className="inline-flex items-center gap-1.5 text-sm text-red-600 hover:underline"><Trash2 className="w-4 h-4" /> Smazat</button>
                  )
                ) : <span />}
                <button disabled={saving} className="inline-flex items-center gap-2 rounded-full bg-ink text-white px-6 py-2.5 font-semibold hover:bg-ember transition-colors disabled:opacity-60">
                  {saving && <Loader2 className="w-4 h-4 animate-spin" />} Uložit
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
