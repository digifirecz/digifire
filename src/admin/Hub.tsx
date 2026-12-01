// Administrace Digifire Hub (přeneseno z původního App.tsx)
import { motion, AnimatePresence } from "motion/react";
import { 
  Flame, 
  Code2, 
  Palette, 
  Zap, 
  ArrowRight, 
  Globe, 
  Mail, 
  Phone,
  Cpu,
  ArrowUpRight,
  Users,
  LayoutDashboard,
  Settings,
  FolderOpen,
  LogOut,
  ChevronRight,
  Save,
  Plus,
  Trash2,
  X,
  Edit,
  Sun,
  Moon,
  CheckCircle,
  Clock
} from "lucide-react";
import { useState, useEffect, createContext, useContext } from "react";
import React from "react";
import { Routes, Route, Link, useNavigate, Navigate, useParams } from "react-router-dom";
import { auth, db } from "../firebase";
import { 
  signInWithPopup, 
  signInWithRedirect,
  getRedirectResult,
  GoogleAuthProvider, 
  onAuthStateChanged, 
  signOut,
  User 
} from "firebase/auth";
import { 
  collection, 
  onSnapshot, 
  doc, 
  setDoc, 
  updateDoc, 
  addDoc, 
  deleteDoc, 
  query, 
  orderBy,
  getDoc
} from "firebase/firestore";

// --- Types ---

enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: any;
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
    },
    operationType,
    path
  }
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  // In a real app we might show a notification here
}

interface Service {
  id?: string;
  title: string;
  description: string;
  icon: string;
  order: number;
}

interface Project {
  id?: string;
  title: string;
  category: string;
  description: string;
  image: string;
  order: number;
}

interface Lead {
  id?: string;
  name: string;
  email: string;
  message: string;
  status: "new" | "contacted" | "closed";
  createdAt: string;
}

interface SiteSettings {
  heroTitle: string;
  heroSubtitle: string;
  footerAbout: string;
}

// --- Theme Manager ---


// --- Icons Mapping ---
const iconMap: Record<string, any> = {
  Code2: <Code2 />,
  Palette: <Palette />,
  Cpu: <Cpu />,
  Zap: <Zap />,
  Globe: <Globe />,
  Settings: <Settings />,
  Monitor: <LayoutDashboard />
};


export function LoginPage({ user }: { user: User | null }) {
  const navigate = useNavigate();
  
  useEffect(() => { 
    // Handle successful redirect
    getRedirectResult(auth).catch((e) => console.error("Redirect check failed:", e));
    
    if (user) navigate("/admin"); 
  }, [user, navigate]);

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: 'select_account' });
    
    try {
      await signInWithPopup(auth, provider);
    } catch (popupError: any) {
      console.warn("Popup failed, switching to redirect mode...", popupError);
      
      try {
        // Using explicit named import variable in a traditional try/catch to avoid scoping issues
        await signInWithRedirect(auth, provider);
      } catch (redirectError: any) {
        console.error("Redirect login failed:", redirectError);
        alert("Kritická chyba přihlášení: " + redirectError.message);
      }
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-6 bg-[var(--bg-main)] relative overflow-hidden font-display">
       <div className="absolute inset-0 bg-brand/5 blur-[150px] rounded-full" />
       <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="w-full max-w-sm bg-[var(--bg-offset)] border border-[var(--border-main)] p-12 rounded-[48px] text-center shadow-2xl relative z-10">
          <div className="w-16 h-16 bg-brand rounded-2xl flex items-center justify-center mx-auto mb-10 fire-glow">
            <Flame className="w-10 h-10 fill-current text-white" />
          </div>
          <h2 className="text-3xl font-bold mb-2 tracking-tighter uppercase italic text-[var(--text-main)]">Digifire Hub</h2>
          <p className="text-[var(--text-muted)] mb-10 text-sm">Administrace agentury</p>
          <button onClick={handleLogin} className="w-full py-4 bg-brand text-white rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-brand-alt transition-all border-none cursor-pointer">
             Přihlásit se přes Google
          </button>
       </motion.div>
    </div>
  );
}

// --- Admin Sub-pages ---

export function AdminDashboard() {
  const adminModules = [
    { title: "Obsah webu", link: "/admin/settings", icon: <Settings />, color: "bg-blue-500", desc: "Hero sekce, patička" },
    { title: "Služby", link: "/admin/services", icon: <LayoutDashboard />, color: "bg-brand", desc: "Správa portfolia služeb" },
    { title: "Portfolio", link: "/admin/projects", icon: <FolderOpen />, color: "bg-purple-500", desc: "Ukázky realizovaných projektů" },
    { title: "Poptávky", link: "/admin/leads", icon: <Mail />, color: "bg-emerald-500", desc: "Zájemci o spolupráci" }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {adminModules.map((m, i) => (
        <Link to={m.link} key={i} className="group bg-[var(--bg-offset)] border border-[var(--border-main)] p-10 rounded-[40px] cursor-pointer hover:border-brand/40 transition-colors no-underline text-white">
          <div className={`w-14 h-14 ${m.color} rounded-2xl flex items-center justify-center mb-8 shadow-xl transition-transform group-hover:scale-110`}>
             {m.icon}
          </div>
          <h3 className="text-2xl font-bold mb-2 tracking-tight text-[var(--text-main)]">{m.title}</h3>
          <p className="text-[var(--text-muted)] text-sm mb-8">{m.desc}</p>
          <div className="flex items-center gap-2 text-brand font-bold text-xs uppercase tracking-[0.2em]">
            Administrovat <ChevronRight className="w-4 h-4" />
          </div>
        </Link>
      ))}
    </div>
  );
}

export function AdminSiteSettings() {
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error" | "info", msg: string } | null>(null);
  const [settings, setSettings] = useState<SiteSettings>({
    heroTitle: "",
    heroSubtitle: "",
    footerAbout: ""
  });

  useEffect(() => {
    if (status) {
      const t = setTimeout(() => setStatus(null), 5000);
      return () => clearTimeout(t);
    }
  }, [status]);

  useEffect(() => {
    const fetch = async () => {
      try {
        const d = await getDoc(doc(db, "siteSettings", "main"));
        if (d.exists()) setSettings(d.data() as SiteSettings);
      } catch (err) {
        handleFirestoreError(err, OperationType.GET, "siteSettings/main");
      }
    };
    fetch();
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: "info", msg: "Ukládám..." });
    try {
      await setDoc(doc(db, "siteSettings", "main"), settings);
      setStatus({ type: "success", msg: "Nastavení úspěšně uloženo!" });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, "siteSettings/main");
      setStatus({ type: "error", msg: "Chyba při ukládání. Zkontrolujte konzoli." });
    }
    setLoading(false);
  };

  const seedProfessionalData = async () => {
    setLoading(true);
    setStatus({ type: "info", msg: "Probíhá zápis profesionálních dat..." });
    try {
      // Seed Site Settings
      const profSettings = {
        heroTitle: "Digitální inovace, které definují standardy trhu.",
        heroSubtitle: "Propojujeme špičkový produktový design a precizní engineering. Pomáháme vizionářům budovat produkty, které akcelerují růst a definují budoucnost digitálního světa.",
        footerAbout: "Jsme technologický partner pro firmy, které vyžadují víc než jen kód. V Digifire zapalujeme potenciál vaší značky skrze inovace a strategický design."
      };
      await setDoc(doc(db, "siteSettings", "main"), profSettings);
      setSettings(profSettings);

      // Seed Services
      const profServices = [
        { title: "Produktový Design", description: "Vytváříme intuitivní UX/UI rozhraní založená na datech, která maximalizují konverzi a loajalitu uživatelů.", icon: "Palette", order: 0 },
        { title: "Engineering", description: "Vyvíjíme robustní cloudové systémy a škálovatelné webové aplikace s důrazem na extrémní výkon.", icon: "Code2", order: 1 },
        { title: "AI Integrace", description: "Implementujeme pokročilé LLM modely a automatizujeme firemní procesy pro získání technologického náskoku.", icon: "Cpu", order: 2 },
        { title: "Digitální Strategie", description: "Definujeme vizuální identity a strategie, které rezonují s cílovou skupinou v moderním digitálním věku.", icon: "Globe", order: 3 }
      ];

      for (const s of profServices) {
        await addDoc(collection(db, "services"), s);
      }

      // Seed Portfolio
      const profProjects = [
        { title: "Nexia AI Platform", category: "Fintech / AI", image: "https://picsum.photos/seed/nexia/1200/800", description: "Komplexní dashboard pro analýzu trhu v reálném čase s využitím prediktivních modelů.", order: 0 },
        { title: "Ethera Brand Identity", category: "Branding", image: "https://picsum.photos/seed/ethera/1200/800", description: "Kompletní vizuální identita a designový systém pro moderní krypto-banku.", order: 1 },
        { title: "Voltify E-mobility", category: "Product Design", image: "https://picsum.photos/seed/voltify/1200/800", description: "Mobilní aplikace pro správu flotily sdílených elektrokol po celé Evropě.", order: 2 },
        { title: "Aura Smart Home", category: "IoT / UX", image: "https://picsum.photos/seed/aura/1200/800", description: "Intuitivní rozhraní pro ovládání chytré domácnosti propojené s hlasovými asistenty.", order: 3 }
      ];

      for (const p of profProjects) {
        await addDoc(collection(db, "projects"), p);
      }

      setStatus({ type: "success", msg: "Profesionální data byla zapsána!" });
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, "seed");
      setStatus({ type: "error", msg: "Zápis selhal. Máte administrátorská práva?" });
    }
    setLoading(false);
  };

  return (
    <div className="max-w-3xl">
       <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-bold tracking-tighter text-[var(--text-main)]">Nastavení obsahu webu</h2>
          <div className="flex gap-4">
             <button 
                onClick={seedProfessionalData}
                disabled={loading}
                className="px-4 py-2 bg-emerald-500/10 text-emerald-500 border border-emerald-500/20 rounded-xl text-[10px] font-bold uppercase tracking-widest hover:bg-emerald-500 hover:text-white transition-all cursor-pointer disabled:opacity-50"
             >
                {loading ? "Pracuji..." : "Vložit profesionální data"}
             </button>
             <Link to="/admin" className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)] hover:text-brand no-underline flex items-center">Zpět</Link>
          </div>
       </div>

       <AnimatePresence>
         {status && (
           <motion.div 
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             exit={{ opacity: 0, x: 20 }}
             className={`fixed top-24 right-10 p-4 rounded-2xl shadow-2xl z-[100] border font-bold text-sm ${
               status.type === "success" ? "bg-emerald-500 text-white border-emerald-400" : 
               status.type === "error" ? "bg-red-500 text-white border-red-400" :
               "bg-brand text-white border-brand-alt"
             }`}
           >
             {status.msg}
           </motion.div>
         )}
       </AnimatePresence>
       
       <form onSubmit={handleSave} className="space-y-8 bg-[var(--bg-offset)] border border-[var(--border-main)] p-10 rounded-[40px]">
          <div className="space-y-2">
             <label className="text-[10px] uppercase font-bold tracking-widest text-brand">Hlavní nadpis (Hero)</label>
             <input 
                value={settings.heroTitle}
                onChange={e => setSettings({...settings, heroTitle: e.target.value})}
                className="w-full bg-[var(--bg-main)] border border-[var(--border-main)] p-5 rounded-2xl text-[var(--text-main)] outline-none focus:border-brand/50 transition-colors"
                placeholder="Nápady, které předběhnou dobu."
             />
          </div>
          <div className="space-y-2">
             <label className="text-[10px] uppercase font-bold tracking-widest text-brand">Podnadpis (Hero)</label>
             <textarea 
                value={settings.heroSubtitle}
                rows={4}
                onChange={e => setSettings({...settings, heroSubtitle: e.target.value})}
                className="w-full bg-[var(--bg-main)] border border-[var(--border-main)] p-5 rounded-2xl text-[var(--text-main)] outline-none focus:border-brand/50 transition-colors"
                placeholder="Krátký popis agentury..."
             />
          </div>
          <div className="space-y-2">
             <label className="text-[10px] uppercase font-bold tracking-widest text-brand">O nás (Patička)</label>
             <textarea 
                value={settings.footerAbout}
                rows={3}
                onChange={e => setSettings({...settings, footerAbout: e.target.value})}
                className="w-full bg-[var(--bg-main)] border border-[var(--border-main)] p-5 rounded-2xl text-[var(--text-main)] outline-none focus:border-brand/50 transition-colors"
             />
          </div>
          
          <button 
            type="submit" 
            disabled={loading}
            className="px-10 py-5 bg-brand text-white rounded-2xl font-black uppercase text-xs tracking-widest flex items-center gap-3 hover:bg-brand-alt transition-all border-none cursor-pointer fire-glow"
          >
             <Save className="w-5 h-5" />
             {loading ? "Ukládám..." : "Uložit změny"}
          </button>
       </form>
    </div>
  );
}

export function AdminServices() {
  const [services, setServices] = useState<Service[]>([]);
  const [editing, setEditing] = useState<Service | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error" | "info", msg: string } | null>(null);

  useEffect(() => {
    if (status) {
      const t = setTimeout(() => setStatus(null), 5000);
      return () => clearTimeout(t);
    }
  }, [status]);

  useEffect(() => {
    const q = query(collection(db, "services"), orderBy("order", "asc"));
    return onSnapshot(q, s => {
      setServices(s.docs.map(d => ({ id: d.id, ...d.data() } as Service)));
    }, err => handleFirestoreError(err, OperationType.LIST, "services"));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setLoading(true);
    try {
      if (editing.id) {
        await updateDoc(doc(db, "services", editing.id), editing as any);
        setStatus({ type: "success", msg: "Služba byla aktualizována" });
      } else {
        await addDoc(collection(db, "services"), editing);
        setStatus({ type: "success", msg: "Nová služba byla přidána" });
      }
      setEditing(null);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, "services");
      setStatus({ type: "error", msg: "Chyba při ukládání služby" });
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    setLoading(true);
    try {
      await deleteDoc(doc(db, "services", id));
      setStatus({ type: "success", msg: "Služba byla odstraněna" });
      setDeletingId(null);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `services/${id}`);
      setStatus({ type: "error", msg: "Službu se nepodařilo smazat" });
    }
    setLoading(false);
  };

  return (
    <div className="max-w-5xl">
       <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-bold tracking-tighter text-[var(--text-main)]">Správa služeb</h2>
          <div className="flex gap-4 items-center">
            <button 
              onClick={() => setEditing({ title: "", description: "", icon: "Zap", order: services.length })}
              className="px-6 py-3 bg-brand text-white rounded-xl font-bold text-xs uppercase tracking-widest flex items-center gap-2 border-none cursor-pointer"
            >
               <Plus className="w-4 h-4" /> Nová služba
            </button>
            <Link to="/admin" className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)] hover:text-brand no-underline">Zpět</Link>
          </div>
       </div>

       <AnimatePresence>
         {status && (
           <motion.div 
             initial={{ opacity: 0, x: 20 }}
             animate={{ opacity: 1, x: 0 }}
             exit={{ opacity: 0, x: 20 }}
             className={`fixed top-24 right-10 p-4 rounded-2xl shadow-2xl z-[100] border font-bold text-sm ${
               status.type === "success" ? "bg-emerald-500 text-white border-emerald-400" : 
               status.type === "error" ? "bg-red-500 text-white border-red-400" :
               "bg-brand text-white border-brand-alt"
             }`}
           >
             {status.msg}
           </motion.div>
         )}
       </AnimatePresence>

       <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {services.map(s => (
            <div key={s.id} className="bg-[var(--bg-offset)] border border-[var(--border-main)] p-8 rounded-[32px] flex justify-between items-start">
               <div>
                  <div className="text-brand mb-4">{iconMap[s.icon] || <Zap />}</div>
                  <h3 className="text-xl font-bold mb-2 text-[var(--text-main)]">{s.title}</h3>
                  <p className="text-[var(--text-muted)] text-sm italic">{s.description.slice(0, 60)}...</p>
               </div>
               <div className="flex gap-2">
                  <button onClick={() => setEditing(s)} className="p-3 bg-[var(--bg-main)] hover:bg-brand/10 text-[var(--text-main)] rounded-xl transition-all border-none cursor-pointer"><Edit className="w-4 h-4" /></button>
                  <button onClick={() => setDeletingId(s.id!)} className="p-3 bg-red-500/10 text-red-400 hover:bg-red-500/20 rounded-xl transition-all border-none cursor-pointer"><Trash2 className="w-4 h-4" /></button>
               </div>
            </div>
          ))}
       </div>

       {/* Delete Confirmation Modal */}
       <AnimatePresence>
          {deletingId && (
            <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
               <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="w-full max-w-sm bg-[var(--bg-offset)] border border-[var(--border-main)] p-8 rounded-[32px] text-center shadow-2xl">
                  <div className="w-12 h-12 bg-red-500/20 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6">
                     <Trash2 className="w-6 h-6" />
                  </div>
                  <h3 className="text-xl font-bold mb-2 text-[var(--text-main)]">Smazat službu?</h3>
                  <p className="text-[var(--text-muted)] text-sm mb-8">Tato akce je nevratná. Opravdu chcete tuto službu odstranit z webu?</p>
                  <div className="flex gap-4">
                     <button onClick={() => setDeletingId(null)} className="flex-1 py-3 bg-[var(--bg-main)] hover:bg-[var(--bg-offset)] border border-[var(--border-main)] rounded-xl font-bold text-xs uppercase tracking-widest cursor-pointer text-[var(--text-main)]">Zrušit</button>
                     <button onClick={() => handleDelete(deletingId)} disabled={loading} className="flex-1 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-bold text-xs uppercase tracking-widest border-none cursor-pointer">
                        {loading ? "Mažu..." : "Smazat"}
                     </button>
                  </div>
               </motion.div>
            </div>
          )}
       </AnimatePresence>

       {/* Edit Modal */}
       <AnimatePresence>
          {editing && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[var(--bg-main)]/80 backdrop-blur-md">
              <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }} className="w-full max-w-xl bg-[var(--bg-offset)] border border-[var(--border-main)] p-10 rounded-[40px] shadow-3xl">
                 <div className="flex justify-between items-center mb-8">
                   <h3 className="text-2xl font-bold text-[var(--text-main)]">{editing.id ? "Editovat službu" : "Nová služba"}</h3>
                   <button onClick={() => setEditing(null)} className="p-2 border-none bg-transparent cursor-pointer text-[var(--text-muted)] hover:text-brand"><X /></button>
                 </div>
                 <form onSubmit={handleSave} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-brand">Název</label>
                        <input value={editing.title} onChange={e => setEditing({...editing, title: e.target.value})} className="w-full bg-[var(--bg-main)] border border-[var(--border-main)] p-4 rounded-xl text-[var(--text-main)] outline-none" required />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-brand">Ikona (Lucide Name)</label>
                        <select value={editing.icon} onChange={e => setEditing({...editing, icon: e.target.value})} className="w-full bg-[var(--bg-main)] border border-[var(--border-main)] p-4 rounded-xl text-[var(--text-main)] outline-none">
                           {Object.keys(iconMap).map(i => <option key={i} value={i}>{i}</option>)}
                        </select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase font-bold tracking-widest text-brand">Popis</label>
                      <textarea value={editing.description} rows={3} onChange={e => setEditing({...editing, description: e.target.value})} className="w-full bg-[var(--bg-main)] border border-[var(--border-main)] p-4 rounded-xl text-[var(--text-main)] outline-none" required />
                    </div>
                    <button type="submit" className="w-full py-5 bg-brand text-white rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-brand-alt transition-all border-none cursor-pointer fire-glow">Uložit službu</button>
                 </form>
              </motion.div>
            </div>
          )}
       </AnimatePresence>
    </div>
  );
}

export function AdminProjects() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [editing, setEditing] = useState<Project | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: "success" | "error" | "info", msg: string } | null>(null);

  useEffect(() => {
    if (status) {
      const t = setTimeout(() => setStatus(null), 5000);
      return () => clearTimeout(t);
    }
  }, [status]);

  useEffect(() => {
    const q = query(collection(db, "projects"), orderBy("order", "asc"));
    return onSnapshot(q, s => {
      setProjects(s.docs.map(d => ({ id: d.id, ...d.data() } as Project)));
    }, err => handleFirestoreError(err, OperationType.LIST, "projects"));
  }, []);

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editing) return;
    setLoading(true);
    try {
      if (editing.id) {
        await updateDoc(doc(db, "projects", editing.id), editing as any);
        setStatus({ type: "success", msg: "Projekt byl aktualizován" });
      } else {
        await addDoc(collection(db, "projects"), editing);
        setStatus({ type: "success", msg: "Nový projekt byl přidán" });
      }
      setEditing(null);
    } catch (err) {
      handleFirestoreError(err, OperationType.WRITE, "projects");
      setStatus({ type: "error", msg: "Chyba při ukládání projektu" });
    }
    setLoading(false);
  };

  const handleDelete = async (id: string) => {
    setLoading(true);
    try {
      await deleteDoc(doc(db, "projects", id));
      setStatus({ type: "success", msg: "Projekt byl odstraněn" });
      setDeletingId(null);
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `projects/${id}`);
      setStatus({ type: "error", msg: "Projekt se nepodařilo smazat" });
    }
    setLoading(false);
  };

  return (
    <div className="max-w-5xl">
       <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-bold tracking-tighter text-[var(--text-main)]">Správa portfolia</h2>
          <div className="flex gap-4 items-center">
            <button 
              onClick={() => setEditing({ title: "", category: "", description: "", image: "https://picsum.photos/seed/new/1200/800", order: projects.length })}
              className="px-6 py-3 bg-brand text-white rounded-xl font-bold text-xs uppercase tracking-widest flex items-center gap-2 border-none cursor-pointer"
            >
               <Plus className="w-4 h-4" /> Nový projekt
            </button>
            <Link to="/admin" className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)] hover:text-brand no-underline">Zpět</Link>
          </div>
       </div>

       <AnimatePresence>
         {status && (
           <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className={`fixed top-24 right-10 p-4 rounded-2xl shadow-2xl z-[100] border font-bold text-sm ${status.type === "success" ? "bg-emerald-500 text-white border-emerald-400" : status.type === "error" ? "bg-red-500 text-white border-red-400" : "bg-brand text-white border-brand-alt"}`}>
             {status.msg}
           </motion.div>
         )}
       </AnimatePresence>

       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map(p => (
            <div key={p.id} className="bg-[var(--bg-offset)] border border-[var(--border-main)] rounded-[32px] overflow-hidden group">
               <div className="h-48 overflow-hidden relative">
                  <img src={p.image} className="w-full h-full object-cover" alt={p.title} referrerPolicy="no-referrer" />
                  <div className="absolute top-4 right-4 flex gap-2">
                    <button onClick={() => setEditing(p)} className="p-3 bg-white/10 backdrop-blur-md hover:bg-brand text-white rounded-xl transition-all border-none cursor-pointer"><Edit className="w-4 h-4" /></button>
                    <button onClick={() => setDeletingId(p.id!)} className="p-3 bg-red-500/20 backdrop-blur-md hover:bg-red-500 text-white rounded-xl transition-all border-none cursor-pointer"><Trash2 className="w-4 h-4" /></button>
                  </div>
               </div>
               <div className="p-6">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-brand mb-2 block">{p.category}</span>
                  <h3 className="text-xl font-bold text-[var(--text-main)]">{p.title}</h3>
               </div>
            </div>
          ))}
       </div>

       {/* Delete Modal */}
       <AnimatePresence>
          {deletingId && (
            <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 bg-black/60 backdrop-blur-sm">
               <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="w-full max-w-sm bg-[var(--bg-offset)] border border-[var(--border-main)] p-8 rounded-[32px] text-center shadow-2xl">
                  <div className="w-12 h-12 bg-red-500/20 text-red-500 rounded-full flex items-center justify-center mx-auto mb-6"><Trash2 className="w-6 h-6" /></div>
                  <h3 className="text-xl font-bold mb-2 text-[var(--text-main)]">Smazat projekt?</h3>
                  <p className="text-[var(--text-muted)] text-sm mb-8">Opravdu chcete tento projekt odstranit z portfolia?</p>
                  <div className="flex gap-4">
                     <button onClick={() => setDeletingId(null)} className="flex-1 py-3 bg-[var(--bg-main)] hover:bg-[var(--bg-offset)] border border-[var(--border-main)] rounded-xl font-bold text-xs uppercase tracking-widest cursor-pointer text-[var(--text-main)]">Zrušit</button>
                     <button onClick={() => handleDelete(deletingId)} disabled={loading} className="flex-1 py-3 bg-red-500 hover:bg-red-600 text-white rounded-xl font-bold text-xs uppercase tracking-widest border-none cursor-pointer">{loading ? "Mažu..." : "Smazat"}</button>
                  </div>
               </motion.div>
            </div>
          )}
       </AnimatePresence>

       {/* Edit Modal */}
       <AnimatePresence>
          {editing && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-[var(--bg-main)]/80 backdrop-blur-md">
              <motion.div initial={{ opacity: 0, y: 50 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 50 }} className="w-full max-w-xl bg-[var(--bg-offset)] border border-[var(--border-main)] p-10 rounded-[40px] shadow-3xl">
                 <div className="flex justify-between items-center mb-8">
                   <h3 className="text-2xl font-bold text-[var(--text-main)]">{editing.id ? "Editovat projekt" : "Nový projekt"}</h3>
                   <button onClick={() => setEditing(null)} className="p-2 border-none bg-transparent cursor-pointer text-[var(--text-muted)] hover:text-brand"><X /></button>
                 </div>
                 <form onSubmit={handleSave} className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-brand">Název</label>
                        <input value={editing.title} onChange={e => setEditing({...editing, title: e.target.value})} className="w-full bg-[var(--bg-main)] border border-[var(--border-main)] p-4 rounded-xl text-[var(--text-main)] outline-none" required />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase font-bold tracking-widest text-brand">Kategorie</label>
                        <input value={editing.category} onChange={e => setEditing({...editing, category: e.target.value})} className="w-full bg-[var(--bg-main)] border border-[var(--border-main)] p-4 rounded-xl text-[var(--text-main)] outline-none" required placeholder="Napr. Fintech / AI" />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase font-bold tracking-widest text-brand">URL Obrázku</label>
                      <input value={editing.image} onChange={e => setEditing({...editing, image: e.target.value})} className="w-full bg-[var(--bg-main)] border border-[var(--border-main)] p-4 rounded-xl text-[var(--text-main)] outline-none" required />
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase font-bold tracking-widest text-brand">Stručný popis</label>
                      <textarea value={editing.description} rows={3} onChange={e => setEditing({...editing, description: e.target.value})} className="w-full bg-[var(--bg-main)] border border-[var(--border-main)] p-4 rounded-xl text-[var(--text-main)] outline-none" required />
                    </div>
                    <button type="submit" className="w-full py-5 bg-brand text-white rounded-2xl font-black uppercase text-xs tracking-widest hover:bg-brand-alt transition-all border-none cursor-pointer fire-glow">Uložit projekt</button>
                 </form>
              </motion.div>
            </div>
          )}
       </AnimatePresence>
    </div>
  );
}

export function AdminLeads() {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [status, setStatus] = useState<{ type: "success" | "error" | "info", msg: string } | null>(null);

  useEffect(() => {
    const q = query(collection(db, "leads"), orderBy("createdAt", "desc"));
    return onSnapshot(q, s => {
      setLeads(s.docs.map(d => ({ id: d.id, ...d.data() } as Lead)));
    }, err => handleFirestoreError(err, OperationType.LIST, "leads"));
  }, []);

  const updateStatus = async (id: string, newStatus: Lead["status"]) => {
    try {
      await updateDoc(doc(db, "leads", id), { status: newStatus });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, `leads/${id}`);
    }
  };

  const deleteLead = async (id: string) => {
    if (!window.confirm("Opravdu chcete tuto poptávku smazat?")) return;
    try {
      await deleteDoc(doc(db, "leads", id));
      setStatus({ type: "success", msg: "Poptávka byla smazána" });
    } catch (err) {
      handleFirestoreError(err, OperationType.DELETE, `leads/${id}`);
    }
  };

  return (
    <div className="max-w-6xl">
      <div className="flex justify-between items-center mb-10">
        <h2 className="text-3xl font-bold tracking-tighter text-[var(--text-main)]">Správa poptávek</h2>
        <Link to="/admin" className="text-xs font-bold uppercase tracking-widest text-[var(--text-muted)] hover:text-brand no-underline">Zpět</Link>
      </div>

      <div className="space-y-6">
        {leads.length > 0 ? leads.map(l => (
          <div key={l.id} className={`bg-[var(--bg-offset)] border border-[var(--border-main)] p-8 rounded-[40px] transition-all ${l.status === 'new' ? 'border-brand/40 shadow-lg' : 'opacity-80'}`}>
            <div className="flex flex-col md:flex-row justify-between gap-8 mb-6">
              <div className="flex items-start gap-4">
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                  l.status === 'new' ? 'bg-brand/20 text-brand' : 
                  l.status === 'contacted' ? 'bg-blue-500/20 text-blue-400' : 
                  'bg-emerald-500/20 text-emerald-400'
                }`}>
                  {l.status === 'new' ? <Flame /> : l.status === 'contacted' ? <Clock /> : <CheckCircle />}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[var(--text-main)]">{l.name}</h3>
                  <a href={`mailto:${l.email}`} className="text-brand text-sm hover:underline">{l.email}</a>
                </div>
              </div>
              <div className="flex bg-[var(--bg-main)] p-1.5 rounded-2xl gap-2 border border-[var(--border-main)] self-start">
                {(["new", "contacted", "closed"] as Lead["status"][]).map(s => (
                  <button 
                    key={s}
                    onClick={() => updateStatus(l.id!, s)}
                    className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all border-none cursor-pointer ${
                      l.status === s ? 'bg-brand text-white' : 'text-[var(--text-muted)] hover:text-brand'
                    }`}
                  >
                    {s === 'new' ? "Nová" : s === 'contacted' ? "Kontaktován" : "Vyřízeno"}
                  </button>
                ))}
              </div>
            </div>
            
            <div className="bg-[var(--bg-main)] p-6 rounded-3xl border border-[var(--border-main)] mb-6">
              <p className="text-[var(--text-main)] leading-relaxed">{l.message}</p>
            </div>
            
            <div className="flex justify-between items-center text-[var(--text-muted)] text-[10px] font-bold uppercase tracking-widest">
              <span>{new Date(l.createdAt).toLocaleString('cs-CZ')}</span>
              <button onClick={() => deleteLead(l.id!)} className="text-red-500 hover:text-red-600 transition-colors border-none bg-transparent cursor-pointer">Smazat záznam</button>
            </div>
          </div>
        )) : (
          <div className="text-center py-20 bg-[var(--bg-offset)] rounded-[40px] border border-[var(--border-main)]">
            <Mail className="w-16 h-16 text-[var(--text-muted)] mx-auto mb-4 opacity-20" />
            <p className="text-[var(--text-muted)] italic">Zatím žádné nové poptávky...</p>
          </div>
        )}
      </div>
    </div>
  );
}

export function AdminLayout({ user, children }: { user: User | null, children: React.ReactNode }) {
  const navigate = useNavigate();
  if (!user) return <Navigate to="/login" />;

  return (
    <div className="min-h-screen bg-[var(--bg-main)] flex flex-col font-sans transition-colors duration-300">
       <header className="h-20 border-b border-[var(--border-main)] flex items-center justify-between px-10 bg-[var(--bg-offset)]/30 backdrop-blur-md">
          <Link to="/" className="flex items-center gap-2 group no-underline text-[var(--text-main)]">
            <Flame className="text-brand w-6 h-6" />
            <span className="font-bold tracking-tighter uppercase text-sm italic">Digifire Hub</span>
          </Link>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex flex-col items-end">
                <span className="text-xs font-bold tracking-tight text-[var(--text-main)]">{user.displayName}</span>
                <span className="text-[9px] text-[var(--text-muted)] uppercase tracking-[0.2em]">{user.email}</span>
            </div>
            <img src={user.photoURL || ""} className="w-10 h-10 rounded-full border border-[var(--border-main)]" alt="Avatar" />
            <button onClick={() => signOut(auth)} className="p-2.5 bg-[var(--bg-offset)] hover:bg-red-500/20 hover:text-red-400 rounded-xl transition-all border-none cursor-pointer text-[var(--text-main)]">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
       </header>
       <main className="p-10 max-w-7xl mx-auto w-full flex-1">
          {children}
       </main>
    </div>
  );
}

// --- Main App ---
