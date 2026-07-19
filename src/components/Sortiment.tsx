import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/site";
import { assetPath } from "@/lib/asset-path";

export function Sortiment() {
  return (
    <section id="sortiment" className="bg-[#F8FAFC] py-20">
      <div className="section-shell">
        <div className="mx-auto max-w-2xl text-center"><h2 className="text-3xl font-black uppercase text-[#111827] sm:text-4xl">Sortiment</h2><div className="mx-auto mt-3 h-1 w-20 bg-[#FACC15]" /><p className="mt-4 text-lg text-[#475569]">Vyberte si z hlavních kategorií elektroinstalačního materiálu.</p></div>
        <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((item) => <article key={item.title} className="group grid min-h-56 grid-cols-[112px_1fr] gap-5 rounded-md border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-[#FACC15] hover:shadow-xl"><div className="relative h-28 self-center"><Image src={assetPath(item.image)} alt={item.title} fill className="object-contain" /></div><div><h3 className="text-xl font-black uppercase leading-tight text-[#111827]">{item.title}</h3><p className="mt-3 text-sm leading-6 text-[#475569]">{item.text}</p><a href="#kontakt" className="focus-ring mt-5 inline-flex items-center gap-2 rounded-sm text-xs font-extrabold uppercase text-[#111827] decoration-[#FACC15] decoration-2 underline-offset-4 group-hover:text-[#F97316]">Zobrazit kategorii <ArrowRight className="h-4 w-4 text-[#FACC15]" /></a></div></article>)}
        </div>
      </div>
    </section>
  );
}
