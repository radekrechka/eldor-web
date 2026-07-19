import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { currentOffer } from "@/data/site";
import { assetPath } from "@/lib/asset-path";

const labelStyles: Record<string, string> = { Akce: "bg-[#F97316]", Novinka: "bg-[#FACC15] text-[#020617]", Skladem: "bg-green-600" };

export function CurrentOffer() {
  return (
    <section id="aktualni-nabidka" className="bg-white py-20">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end"><div><h2 className="text-3xl font-black uppercase text-[#111827] sm:text-4xl">Aktuální nabídka</h2><div className="mt-3 h-1 w-20 bg-[#FACC15]" /></div><a href="#kontakt" className="focus-ring inline-flex items-center gap-2 rounded-sm text-sm font-extrabold uppercase text-[#111827] hover:text-[#F97316]">Zobrazit všechny akce <ArrowRight className="h-4 w-4 text-[#FACC15]" /></a></div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-4">{currentOffer.map((item) => <article key={item.title} className="relative rounded-md border border-slate-200 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:border-[#FACC15] hover:shadow-xl"><span className={`absolute left-4 top-4 z-10 rounded-sm px-2 py-1 text-xs font-black uppercase text-white ${labelStyles[item.label]}`}>{item.label}</span><div className="relative h-36"><Image src={assetPath(item.image)} alt={item.title} fill className="object-contain" /></div><h3 className="mt-5 text-lg font-black text-[#111827]">{item.title}</h3><p className="mt-2 min-h-14 text-sm leading-6 text-[#475569]">{item.text}</p><a href="#kontakt" className="focus-ring mt-5 inline-flex items-center gap-2 rounded-sm text-sm font-bold text-[#111827] hover:text-[#F97316]">Zjistit dostupnost <ArrowRight className="h-4 w-4 text-[#FACC15]" /></a></article>)}</div>
      </div>
    </section>
  );
}
