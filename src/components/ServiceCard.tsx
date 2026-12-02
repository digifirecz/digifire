"use client";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Icon, Photo } from "./ui";
import type { Service } from "../content";

/** Karta služby: fotka (nebo ikona), název, popis. S `details` navíc výčet, co služba obsahuje. */
export function ServiceCard({ s, details = false }: { s: Service; details?: boolean }) {
  return (
    <Link href={`/sluzby/${s.slug}`} className="group flex flex-col h-full rounded-3xl bg-paper overflow-hidden border border-transparent transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-ink/10 hover:shadow-[0_24px_48px_-28px_rgba(11,11,12,0.35)]">
      <div className="relative overflow-hidden aspect-[16/10]">
        <Photo
          src={s.image} alt={s.title}
          className="w-full h-full transition-transform duration-700 group-hover:scale-[1.04]"
          fallback={<div className="w-full h-full flex items-center justify-center bg-sand text-ember"><Icon name={s.icon} className="w-14 h-14 transition-transform duration-500 group-hover:scale-110" /></div>}
        />
      </div>
      <div className="flex flex-col flex-1 p-6 sm:p-7">
        <h3 className="t-h3 transition-colors group-hover:text-ember">{s.title}</h3>
        {details ? (
          <ul className="mt-4 space-y-2 text-[15px]">
            {s.deliverables.map((d) => (
              <li key={d.title} className="flex gap-2"><Check className="w-4 h-4 mt-1 text-ember shrink-0" />{d.title}</li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-muted leading-relaxed">{s.short}</p>
        )}
        <span className="mt-auto pt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-ember">
          Zjistit více <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
        </span>
      </div>
    </Link>
  );
}
