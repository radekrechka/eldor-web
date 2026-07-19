import Image from "next/image";
import { ArrowRight, Zap } from "lucide-react";
import { Benefits } from "./Benefits";
import { assetPath } from "@/lib/asset-path";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden bg-[#020617] text-white">
      <div className="absolute inset-0 technical-grid opacity-50" aria-hidden />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_72%_20%,rgba(250,204,21,.2),transparent_30%),linear-gradient(90deg,#020617_0%,rgba(2,6,23,.96)_42%,rgba(2,6,23,.55)_100%)]" aria-hidden />
      <div className="section-shell relative grid min-h-[620px] items-center gap-10 py-16 lg:grid-cols-[1fr_1.08fr] lg:py-20">
        <div className="fade-in max-w-2xl">
          <p className="mb-5 inline-flex items-center gap-2 text-sm font-extrabold uppercase tracking-wide text-[#FACC15]"><Zap className="h-4 w-4" />Vaše spolehlivá volba v elektro</p>
          <h1 className="text-4xl font-black leading-tight tracking-normal text-white sm:text-5xl lg:text-6xl">Elektroinstalační materiál pro <span className="text-[#FACC15]">stavby, firmy a řemeslníky</span></h1>
          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-200">Velkoobchod elektro v Dobříši. Dodáváme kabely, vodiče, osvětlení, jističe, zásuvky, hromosvodný materiál a kompletní elektroinstalační sortiment pro profesionální použití.</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#kontakt" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md bg-[#FACC15] px-6 py-4 font-extrabold uppercase text-[#020617] transition hover:-translate-y-0.5 hover:bg-[#F97316]">Poptat materiál <ArrowRight className="h-5 w-5" /></a>
            <a href="#sortiment" className="focus-ring inline-flex items-center justify-center gap-2 rounded-md border border-white/40 px-6 py-4 font-extrabold uppercase text-white transition hover:-translate-y-0.5 hover:border-[#FACC15] hover:text-[#FACC15]">Zobrazit sortiment <ArrowRight className="h-5 w-5" /></a>
          </div>
        </div>
        <div className="relative min-h-[330px] overflow-hidden rounded-md border border-white/10 shadow-2xl shadow-black/40 lg:min-h-[460px]">
          <Image src={assetPath("/images/hero-electrician.png")} alt="Elektroinstalační materiál a kabely ve skladu" fill className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-r from-[#020617]/55 via-transparent to-transparent" />
        </div>
      </div>
      <Benefits />
    </section>
  );
}
