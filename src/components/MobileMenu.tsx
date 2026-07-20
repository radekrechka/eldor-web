import { navItems } from "@/data/site";
import { assetPath } from "@/lib/asset-path";

export function MobileMenu({ open, onNavigate }: { open: boolean; onNavigate: () => void }) {
  if (!open) return null;
  return (
    <nav aria-label="Mobilní navigace" className="border-t border-white/10 bg-[#020617] px-4 py-4 lg:hidden">
      <div className="mx-auto flex max-w-xl flex-col gap-2">
        {navItems.map((item) => <a onClick={onNavigate} key={item.href} href={assetPath(item.href)} className="focus-ring rounded-md px-3 py-3 text-sm font-bold uppercase text-slate-100 hover:bg-white/5 hover:text-[#FACC15]">{item.label}</a>)}
        <a onClick={onNavigate} href={assetPath("/#kontakt")} className="focus-ring mt-2 rounded-md bg-[#FACC15] px-4 py-3 text-center text-sm font-extrabold uppercase text-[#020617]">Poptat materiál</a>
      </div>
    </nav>
  );
}
