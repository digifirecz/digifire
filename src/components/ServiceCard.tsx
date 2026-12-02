"use client";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Icon, Photo } from "./ui";
import type { Service } from "../content";

/** Karta služby: fotka (nebo ikona), název, popis. S `details` navíc výčet, co služba obsahuje.
 *  Hover: karta se jemně nadzvedne a „zahřeje“ (teplejší pozadí), ikona se rozhoupe, dole proběhne oranžová linka. */
export function ServiceCard({ s, details = false }: { s: Service; details?: boolean }) {
  return (
    <Link
      href={`/sluzby/${s.slug}`}
      className="group relative flex flex-col h-full rounded-3xl bg-paper overflow-hidden border border-transparent transition-[transform,box-shadow,border-color,background-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 hover:bg-[#FBF1E9] hover:border-ember/15 hover:shadow-[0_28px_50px_-30px_rgba(255,77,0,0.45)]"
    >
      <div className="relative overflow-hidden aspect-[16/10]">
        <Photo
          src={s.image} alt={s.title}
          className="w-full h-full transition-transform duration-700 group-hover:scale-[1.04]"
          fallback={
            <div className="w-full h-full flex items-center justify-center bg-sand transition-colors duration-500 group-hover:bg-[#F7E3D6] text-ember">
              <Icon name={s.icon} className="w-14 h-14 group-hover:animate-[card-wiggle_0.7s_ease-in-out_forwards]" />
            </div>
          }
        />
      </div>
      <div className="flex flex-col flex-1 p-6 sm:p-7">
        <h3 className="t-h3 transition-colors duration-300 group-hover:text-ember">{s.title}</h3>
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
          Zjistit více <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1.5" />
        </span>
      </div>
      {/* oranžová linka, která při najetí proběhne zleva doprava */}
      <span aria-hidden className="absolute left-0 bottom-0 h-[3px] w-full bg-ember origin-left scale-x-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
    </Link>
  );
}
