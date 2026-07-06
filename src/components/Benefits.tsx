import { Handshake, PackageCheck, Truck } from "lucide-react";
import { benefits } from "@/data/site";

const icons = { PackageCheck, Truck, Handshake };

export function Benefits() {
  return (
    <div className="relative border-t border-white/10 bg-[#07111f]/95 py-6">
      <div className="section-shell grid gap-5 md:grid-cols-3">
        {benefits.map((item) => {
          const Icon = icons[item.icon as keyof typeof icons];
          return <div key={item.title} className="flex items-center gap-4 border-white/10 md:border-r md:last:border-r-0"><Icon className="h-9 w-9 shrink-0 text-[#FACC15]" /><div><h2 className="text-sm font-extrabold uppercase text-[#FACC15]">{item.title}</h2><p className="mt-1 text-sm leading-6 text-slate-100">{item.text}</p></div></div>;
        })}
      </div>
    </div>
  );
}
