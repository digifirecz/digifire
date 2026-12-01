// Vercel Cron: jednou denně pošle drobný dotaz do Supabase, aby bezplatný projekt neusnul (uspává se po týdnu nečinnosti).
export default async function handler(_req: unknown, res: { status: (n: number) => { json: (b: unknown) => void } }) {
  const url = process.env.VITE_SUPABASE_URL;
  const key = process.env.VITE_SUPABASE_ANON_KEY;
  if (!url || !key) return res.status(500).json({ ok: false, error: "Chybí VITE_SUPABASE_URL / VITE_SUPABASE_ANON_KEY" });
  try {
    const r = await fetch(`${url}/rest/v1/faq?select=id&limit=1`, { headers: { apikey: key, Authorization: `Bearer ${key}` } });
    return res.status(200).json({ ok: r.ok, status: r.status, at: new Date().toISOString() });
  } catch (e) {
    return res.status(500).json({ ok: false, error: String(e) });
  }
}
