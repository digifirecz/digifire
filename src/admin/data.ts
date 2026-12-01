import { useCallback, useEffect, useState } from "react";
import { supabase } from "../lib/supabase";

export type Row = { id: string } & Record<string, any>;

/** Seznam řádků tabulky. `reload()` načte data znovu (po uložení / smazání). */
export function useCollection(table: string | null, sortBy?: string, dir: "asc" | "desc" = "asc") {
  const [rows, setRows] = useState<Row[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const reload = useCallback(async () => {
    if (!table) { setRows([]); setLoading(false); return; }
    setLoading(true);
    let q = supabase.from(table).select("*");
    if (sortBy) q = q.order(sortBy, { ascending: dir === "asc", nullsFirst: false });
    const { data, error } = await q;
    if (error) setError(error.message);
    else { setError(""); setRows((data as Row[]) || []); }
    setLoading(false);
  }, [table, sortBy, dir]);

  useEffect(() => { reload(); }, [reload]);
  return { rows, loading, error, reload };
}

const clean = (data: Record<string, any>) => {
  const out: Record<string, any> = {};
  for (const [k, v] of Object.entries(data)) out[k] = v === "" ? null : v; // prázdné pole = NULL (čísla, data)
  return out;
};

export async function createRow(table: string, data: Record<string, any>) {
  const { error } = await supabase.from(table).insert(clean(data));
  if (error) throw error;
}
export async function updateRow(table: string, id: string, data: Record<string, any>) {
  const { error } = await supabase.from(table).update(clean(data)).eq("id", id);
  if (error) throw error;
}
export async function deleteRow(table: string, id: string) {
  const { error } = await supabase.from(table).delete().eq("id", id);
  if (error) throw error;
}

/** Nastavení webu (tabulka site_settings, klíč → JSON). */
export async function getSetting(key: string) {
  const { data } = await supabase.from("site_settings").select("data").eq("key", key).maybeSingle();
  return (data?.data as Record<string, string>) || {};
}
export async function saveSetting(key: string, data: Record<string, any>) {
  const { error } = await supabase.from("site_settings").upsert({ key, data });
  if (error) throw error;
}

export const formatPrice = (n: unknown) => {
  const v = typeof n === "string" ? Number(n) : n;
  return typeof v === "number" && !isNaN(v) ? v.toLocaleString("cs-CZ") + " Kč" : "—";
};
export const formatDate = (s: unknown) => {
  if (!s || typeof s !== "string") return "—";
  const d = new Date(s);
  return isNaN(+d) ? s : d.toLocaleDateString("cs-CZ");
};
