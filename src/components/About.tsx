import Image from "next/image";
import { BadgeCheck, ShieldCheck, Timer } from "lucide-react";
import { aboutValues } from "@/data/site";
import { assetPath } from "@/lib/asset-path";

const icons = { ShieldCheck, BadgeCheck, Timer };

export function About() {
  return (
    <section id="o-nas" className="bg-[#F8FAFC] py-20">
      <div className="section-shell grid gap-12 lg:grid-cols-[1fr_.9fr] lg:items-center">
        <div><h2 className="text-3xl font-black uppercase text-[#111827] sm:text-4xl">O společnosti ELDOR</h2><div className="mt-3 h-1 w-20 bg-[#FACC15]" /><p className="mt-6 text-lg leading-8 text-[#475569]">ELDOR je velkoobchod elektroinstalačního materiálu se sídlem v Dobříši. Dodáváme kompletní sortiment pro elektromontážní firmy, stavební společnosti, řemeslníky a zákazníky hledající spolehlivost, odborné poradenství a osobní přístup.</p><div className="mt-8 grid gap-4 sm:grid-cols-3">{aboutValues.map((item) => { const Icon = icons[item.icon as keyof typeof icons]; return <div key={item.title} className="rounded-md border border-slate-200 bg-white p-5"><Icon className="h-8 w-8 text-[#FACC15]" /><h3 className="mt-4 font-black text-[#111827]">{item.title}</h3><p className="mt-2 text-sm leading-6 text-[#475569]">{item.text}</p></div>; })}</div></div>
        <div className="relative min-h-[360px] overflow-hidden rounded-md shadow-xl"><Image src={assetPath("/images/storefront.jpg")} alt="Provozovna ELDOR v Dobříši" fill className="object-cover" /></div>
      </div>
    </section>
  );
}
