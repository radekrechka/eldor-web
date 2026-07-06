import { ArrowRight, ClipboardList, FileText, Truck } from "lucide-react";

const steps = [
  { title: "1. Poptávka", text: "Pošlete nám soupis nebo poptávku.", icon: ClipboardList },
  { title: "2. Nabídka", text: "Připravíme nabídku na míru.", icon: FileText },
  { title: "3. Dodání", text: "Materiál dodáme v dohodnutém termínu.", icon: Truck },
];

export function ConstructionSupply() {
  return (
    <section id="pro-stavby" className="relative overflow-hidden bg-[#07111f] py-20 text-white">
      <div className="absolute inset-0 technical-grid opacity-40" aria-hidden />
      <div className="section-shell relative grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
        <div><h2 className="text-3xl font-black uppercase leading-tight sm:text-4xl">Kompletní dodávky <span className="block text-[#FACC15]">pro vaši stavbu</span></h2><p className="mt-6 text-lg leading-8 text-slate-200">Pomůžeme vám zajistit elektroinstalační materiál od kabelů a rozvaděčů až po osvětlení, zásuvky, jištění a hromosvodný materiál. Stačí zaslat soupis nebo poptávku - připravíme nabídku podle vašich potřeb.</p><a href="#kontakt" className="focus-ring mt-8 inline-flex items-center gap-2 rounded-md bg-[#FACC15] px-6 py-4 font-extrabold uppercase text-[#020617] transition hover:-translate-y-0.5 hover:bg-[#F97316]">Poptat dodávku <ArrowRight className="h-5 w-5" /></a></div>
        <div className="grid gap-5 md:grid-cols-3">{steps.map(({ title, text, icon: Icon }) => <div key={title} className="rounded-md border border-white/15 bg-white/5 p-6 text-center backdrop-blur"><div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full border-2 border-[#FACC15]"><Icon className="h-9 w-9 text-[#FACC15]" /></div><h3 className="mt-5 font-black uppercase">{title}</h3><p className="mt-2 text-sm leading-6 text-slate-200">{text}</p></div>)}</div>
      </div>
    </section>
  );
}
