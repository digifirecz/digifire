import Link from "next/link";
import { ArrowUpRight, Check } from "lucide-react";
import { Photo } from "./ui";
import type { Reference } from "../content";
import { useI18n } from "../lib/site";
import { contents } from "../i18n";

/** Karta reference: obrázek, klient, co jsme dělali, výsledek a odkaz na živý web. */
export function ReferenceCard({ r }: { r: Reference }) {
  const { t, path, c } = useI18n();
  // Názvy použitých služeb v jazyce stránky (reference ukládá české slugy)
  const serviceTitles = (r.services ?? [])
    .map((slug) => c.services[contents.cs.services.findIndex((s) => s.slug === slug)]?.title)
    .filter(Boolean) as string[];
  const internal = r.slug ? `${path("portfolio")}/${r.slug}` : undefined;
  const Wrapper: any = internal ? Link : r.url ? "a" : "div";
  const linkProps = internal ? { href: internal } : r.url ? { href: r.url, target: "_blank", rel: "noopener noreferrer" } : {};
  return (
    <Wrapper {...linkProps} className="group flex flex-col h-full rounded-[28px] bg-white border border-ink/10 overflow-hidden hover:border-ink/25 transition-colors">
      <div className="relative overflow-hidden">
        <Photo sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw" src={r.image} alt={`${r.client}: ${r.title}`} className="w-full aspect-[16/10] transition-transform duration-700 group-hover:scale-[1.03]" />
        <span className={`absolute top-4 right-4 rounded-full px-3 py-1 text-xs font-semibold ${r.kind === "klient" ? "bg-ember text-white" : "bg-white/90 text-ink backdrop-blur"}`}>
          {r.kind === "klient" ? t.portfolio.client : t.portfolio.demo}
        </span>
      </div>
      <div className="flex flex-col flex-1 p-7">
        <h3 className="t-h3 group-hover:text-ember transition-colors">{r.client}</h3>
        {serviceTitles.length > 0 && (
          <ul className="mt-3 flex flex-wrap gap-1.5">
            {serviceTitles.map((st) => <li key={st} className="rounded-full bg-ember/10 text-ember px-3 py-1 text-xs font-semibold">{st}</li>)}
          </ul>
        )}
        <p className="mt-4 text-muted leading-relaxed flex-1">{r.text}</p>
        {serviceTitles.length === 0 && r.did.length > 0 && (
          <ul className="mt-5 grid sm:grid-cols-2 gap-x-4 gap-y-2 text-[15px]">
            {r.did.map((d) => <li key={d} className="flex gap-2"><Check className="w-4 h-4 mt-1 text-ember shrink-0" />{d}</li>)}
          </ul>
        )}
        {(r.result || r.url || internal) && (
          <div className="mt-6 pt-5 border-t border-ink/10 flex items-center justify-between gap-4">
            {r.result ? <span className="font-display font-bold">{r.result}</span> : <span />}
            {(r.url || internal) && <span className="inline-flex items-center gap-1 text-sm font-semibold">{t.portfolio.view} <ArrowUpRight className="w-4 h-4 transition-transform group-hover:rotate-45" /></span>}
          </div>
        )}
      </div>
    </Wrapper>
  );
}
