import { Building2, Cable, Construction, Factory, HardHat, Landmark } from "lucide-react";
import { targetGroups } from "@/data/site";

const icons = { Cable, Construction, Building2, Factory, Landmark, HardHat };

export function TargetGroups() {
  return (
    <section className="bg-white py-16">
      <div className="section-shell"><h2 className="text-center text-3xl font-black uppercase text-[#111827] sm:text-4xl">Dodáváme pro</h2><div className="mx-auto mt-3 h-1 w-20 bg-[#FACC15]" />
        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-6">
          {targetGroups.map((item) => { const Icon = icons[item.icon as keyof typeof icons]; return <div key={item.title} className="flex min-h-36 flex-col items-center justify-center gap-4 border border-slate-200 bg-[#F8FAFC] p-4 text-center transition hover:border-[#FACC15] hover:bg-white"><Icon className="h-10 w-10 text-[#111827]" /><h3 className="text-sm font-extrabold text-[#111827]">{item.title}</h3></div>; })}
        </div>
      </div>
    </section>
  );
}
