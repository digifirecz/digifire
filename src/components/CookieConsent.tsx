"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useI18n } from "../lib/site";

/**
 * Měření návštěvnosti (Google Analytics 4) + cookie lišta.
 * Google Analytics se načte AŽ po souhlasu. Bez měřicího ID se lišta vůbec nezobrazí
 * (web pak žádné cookies nepoužívá, není k čemu dávat souhlas).
 * ID vložte sem, např. "G-ABC123XYZ9".
 */
export const GA_ID: string = "G-D3XE3MYQZ7";

const KEY = "df-consent"; // "granted" | "denied"
const OPEN_EVENT = "df:cookies";

/** Znovu otevře lištu (odkaz „Nastavení cookies“ v patičce). */
export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_EVENT));
export const analyticsEnabled = GA_ID !== "";

function readConsent(): string | null {
  try { return localStorage.getItem(KEY); } catch { return null; }
}

/** Měří se jen na ostrém webu (ne na localhostu ani v náhledech Vercelu). */
const LIVE_HOSTS = ["www.liftdigi.cz", "liftdigi.cz"];
/** Vlastní zařízení: otevřete www.liftdigi.cz/?notrack=1 (zpět: ?notrack=0). */
const NOTRACK_KEY = "liftdigi-notrack";

function trackingAllowed(): boolean {
  if (!LIVE_HOSTS.includes(location.hostname)) return false;
  try {
    const q = new URLSearchParams(location.search).get("notrack");
    if (q === "1") localStorage.setItem(NOTRACK_KEY, "1");
    if (q === "0") localStorage.removeItem(NOTRACK_KEY);
    return localStorage.getItem(NOTRACK_KEY) !== "1";
  } catch {
    return true;
  }
}

function loadGa() {
  const w = window as unknown as { dataLayer: unknown[]; gtag?: (...a: unknown[]) => void; __gaLoaded?: boolean };
  if (!GA_ID || w.__gaLoaded || !trackingAllowed()) return;
  w.__gaLoaded = true;
  w.dataLayer = w.dataLayer || [];
  w.gtag = function gtag() { w.dataLayer.push(arguments); };
  w.gtag("js", new Date());
  w.gtag("config", GA_ID);
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(s);
}

/**
 * Událost do Google Analytics. Odešle se jen se souhlasem (gtag existuje až po „Přijmout“).
 * Nikdy sem neposílejte osobní údaje (jméno, e-mail, telefon, text zprávy).
 */
export function track(event: string, params: Record<string, string | number | undefined> = {}) {
  const w = window as unknown as { gtag?: (...a: unknown[]) => void; __gaLoaded?: boolean };
  if (!w.__gaLoaded || !w.gtag) return;
  w.gtag("event", event, params);
}

/** Smaže cookies Google Analytics po odvolání souhlasu. */
function clearGaCookies() {
  const host = location.hostname.replace(/^www\./, "");
  document.cookie.split(";").map((c) => c.split("=")[0].trim()).filter((n) => n === "_ga" || n.startsWith("_ga_")).forEach((n) => {
    for (const domain of ["", `; domain=.${host}`]) document.cookie = `${n}=; Max-Age=0; path=/${domain}`;
  });
}

export function CookieConsent() {
  const { t, path } = useI18n();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!analyticsEnabled) return;
    trackingAllowed(); // uloží ?notrack=1/0 hned, i když souhlas ještě nepadl
    const c = readConsent();
    if (c === "granted") loadGa();
    else if (c === null) setOpen(true);
    const reopen = () => setOpen(true);
    window.addEventListener(OPEN_EVENT, reopen);
    // Kliky na e-mail, telefon a tlačítka vedoucí na kontakt (jeden posluchač pro celý web)
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.("a");
      const href = a?.getAttribute("href");
      if (!a || !href) return;
      const page = location.pathname;
      if (href.startsWith("mailto:")) track("contact_click", { method: "email", page });
      else if (href.startsWith("tel:")) track("contact_click", { method: "phone", page });
      else if (/^\/(kontakt|en\/contact)(\?|$)/.test(href)) {
        track("cta_click", { label: (a.textContent || "").trim().slice(0, 60), page, target: href });
      }
    };
    document.addEventListener("click", onClick, true);
    return () => {
      window.removeEventListener(OPEN_EVENT, reopen);
      document.removeEventListener("click", onClick, true);
    };
  }, []);

  if (!open) return null;

  const decide = (value: "granted" | "denied") => {
    try { localStorage.setItem(KEY, value); } catch { /* soukromé okno: volba platí do zavření */ }
    if (value === "granted") loadGa();
    else {
      const wasLoaded = (window as unknown as { __gaLoaded?: boolean }).__gaLoaded;
      clearGaCookies();
      if (wasLoaded) location.reload(); // vypnout už běžící měření
    }
    setOpen(false);
  };

  const btn = "flex-1 rounded-full px-5 py-2.5 text-sm font-semibold transition-colors duration-300";
  return (
    <div role="dialog" aria-live="polite" aria-label={t.cookies.title}
      className="hero-in fixed z-[60] bottom-4 left-4 right-4 sm:left-auto sm:max-w-sm rounded-3xl bg-white border border-ink/10 shadow-[0_30px_60px_-30px_rgba(0,0,0,.45)] p-6">
      <div className="font-display font-bold text-lg">{t.cookies.title}</div>
      <p className="mt-2 text-sm text-muted leading-relaxed">
        {t.cookies.text}{" "}
        <Link href={path("privacy")} className="underline underline-offset-2 hover:text-ink">{t.cookies.more}</Link>
      </p>
      {/* Obě tlačítka stejně výrazná: odmítnout musí jít stejně snadno jako přijmout. */}
      <div className="mt-5 flex gap-2">
        <button onClick={() => decide("denied")} className={`${btn} border border-ink/15 hover:border-ink/40`}>{t.cookies.reject}</button>
        <button onClick={() => decide("granted")} className={`${btn} bg-ink text-white hover:bg-ember`}>{t.cookies.accept}</button>
      </div>
    </div>
  );
}
