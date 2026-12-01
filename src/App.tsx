import { useEffect, useState, type ReactNode } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { onAuthStateChanged, type User } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "./firebase";
import Home from "./pages/Home";
import { ServicesPage, ServiceDetailPage } from "./pages/Services";
import { IndustriesPage, CasesPage, AboutPage, CareerPage, PrivacyPage } from "./pages/Company";
import ContactPage from "./pages/Contact";
import {
  LoginPage, AdminLayout, AdminDashboard, AdminSiteSettings, AdminServices, AdminProjects, AdminLeads,
} from "./admin/Hub";

const ADMIN_EMAIL = "filipmachala88@gmail.com";

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    return onAuthStateChanged(auth, async (u) => {
      setUser(u);
      setAuthReady(true);
      // Při prvním přihlášení vytvoří admin záznam
      if (u && u.email?.toLowerCase() === ADMIN_EMAIL) {
        try {
          const ref = doc(db, "users", u.uid);
          if (!(await getDoc(ref)).exists()) await setDoc(ref, { uid: u.uid, email: u.email, role: "admin" });
        } catch (err) {
          console.warn("Admin bootstrap selhal:", err);
        }
      }
    });
  }, []);

  // Admin stránky čekají na ověření přihlášení; veřejný web se vykreslí hned.
  const admin = (page: ReactNode) =>
    authReady ? <AdminLayout user={user}>{page}</AdminLayout> : <div className="min-h-screen bg-ink" />;

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/sluzby" element={<ServicesPage />} />
      <Route path="/sluzby/:slug" element={<ServiceDetailPage />} />
      <Route path="/odvetvi" element={<IndustriesPage />} />
      <Route path="/reference" element={<CasesPage />} />
      <Route path="/o-nas" element={<AboutPage />} />
      <Route path="/kariera" element={<CareerPage />} />
      <Route path="/kontakt" element={<ContactPage />} />
      <Route path="/ochrana-osobnich-udaju" element={<PrivacyPage />} />
      <Route path="/login" element={authReady ? <LoginPage user={user} /> : <div className="min-h-screen bg-ink" />} />
      <Route path="/admin" element={admin(<AdminDashboard />)} />
      <Route path="/admin/settings" element={admin(<AdminSiteSettings />)} />
      <Route path="/admin/services" element={admin(<AdminServices />)} />
      <Route path="/admin/projects" element={admin(<AdminProjects />)} />
      <Route path="/admin/leads" element={admin(<AdminLeads />)} />
      <Route path="*" element={<Navigate to="/" />} />
    </Routes>
  );
}
