// Vercel Cron: jednou denně pošle drobný dotaz do Supabase, aby bezplatný projekt neusnul (uspává se po týdnu nečinnosti).
export const dynamic = "force-dynamic";

export async function GET() {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return Response.json({ ok: false, error: "Chybí nastavení Supabase" }, { status: 500 });
  try {
    const r = await fetch(`${url}/rest/v1/faq?select=id&limit=1`, { headers: { apikey: key, Authorization: `Bearer ${key}` }, cache: "no-store" });
    return Response.json({ ok: r.ok, status: r.status, at: new Date().toISOString() });
  } catch (e) {
    return Response.json({ ok: false, error: String(e) }, { status: 500 });
  }
}
