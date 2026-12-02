import { useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "../lib/supabase";
import { AdminApp, LoginPage } from "./AdminApp";

/** Přihlášení se načítá jen v adminu, aby veřejný web zbytečně nestahoval auth knihovnu. */
function useSession() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true); });
    const { data } = supabase.auth.onAuthStateChange((_e, s) => { setSession(s); setReady(true); });
    return () => data.subscription.unsubscribe();
  }, []);
  return { session, ready };
}

export function LoginRoute() {
  const { session, ready } = useSession();
  return ready ? <LoginPage session={session} /> : <div className="min-h-screen bg-ink" />;
}

export function AdminRoute() {
  const { session, ready } = useSession();
  return <AdminApp session={session} ready={ready} />;
}
