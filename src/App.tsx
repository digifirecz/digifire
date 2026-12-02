import { lazy, Suspense } from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import Home from "./pages/Home";
import { SiteProvider } from "./lib/site";
import { useSeo } from "./lib/useSeo";

// Podstránky a admin se stahují až když je návštěvník otevře → úvodní stránka se načte rychleji.
const ServicesPage = lazy(() => import("./pages/Services").then((m) => ({ default: m.ServicesPage })));
const ServiceDetailPage = lazy(() => import("./pages/Services").then((m) => ({ default: m.ServiceDetailPage })));
const PrivacyPage = lazy(() => import("./pages/Company").then((m) => ({ default: m.PrivacyPage })));
const NotFoundPage = lazy(() => import("./pages/Company").then((m) => ({ default: m.NotFoundPage })));
const ContactPage = lazy(() => import("./pages/Contact"));
const ReferencesPage = lazy(() => import("./pages/References"));
const LoginRoute = lazy(() => import("./admin/AdminEntry").then((m) => ({ default: m.LoginRoute })));
const AdminRoute = lazy(() => import("./admin/AdminEntry").then((m) => ({ default: m.AdminRoute })));

export default function App() {
  useSeo();
  return (
    <SiteProvider>
      <Suspense fallback={<div className="min-h-screen bg-ink" />}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sluzby" element={<ServicesPage />} />
          <Route path="/sluzby/:slug" element={<ServiceDetailPage />} />
          <Route path="/o-nas" element={<Navigate to="/" replace />} />
          <Route path="/portfolio" element={<ReferencesPage />} />
          <Route path="/reference" element={<Navigate to="/portfolio" replace />} />
          <Route path="/kontakt" element={<ContactPage />} />
          <Route path="/ochrana-osobnich-udaju" element={<PrivacyPage />} />
          <Route path="/login" element={<LoginRoute />} />
          <Route path="/admin/*" element={<AdminRoute />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </SiteProvider>
  );
}
