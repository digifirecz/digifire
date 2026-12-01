import { useEffect, useState } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import type { Session } from "@supabase/supabase-js";
import { supabase } from "./lib/supabase";
import Home from "./pages/Home";
import { ServicesPage, ServiceDetailPage } from "./pages/Services";
import { PrivacyPage, NotFoundPage } from "./pages/Company";
import ContactPage from "./pages/Contact";
import ReferencesPage from "./pages/References";
import { AdminApp, LoginPage } from "./admin/AdminApp";
import { SiteProvider } from "./lib/site";

export default function App() {
  const [session, setSession] = useState<Session | null>(null);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setAuthReady(true); });
    const { data } = supabase.auth.onAuthStateChange((_e, s) => { setSession(s); setAuthReady(true); });
    return () => data.subscription.unsubscribe();
  }, []);

  return (
    <SiteProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sluzby" element={<ServicesPage />} />
        <Route path="/sluzby/:slug" element={<ServiceDetailPage />} />
        <Route path="/o-nas" element={<Navigate to="/" replace />} />
        <Route path="/portfolio" element={<ReferencesPage />} />
        <Route path="/reference" element={<Navigate to="/portfolio" replace />} />
        <Route path="/kontakt" element={<ContactPage />} />
        <Route path="/ochrana-osobnich-udaju" element={<PrivacyPage />} />
        <Route path="/login" element={authReady ? <LoginPage session={session} /> : <div className="min-h-screen bg-ink" />} />
        <Route path="/admin/*" element={<AdminApp session={session} ready={authReady} />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </SiteProvider>
  );
}
