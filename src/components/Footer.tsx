import { contact, navItems } from "@/data/site";
import { assetPath } from "@/lib/asset-path";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="bg-[#020617] py-12 text-white">
      <div className="section-shell grid gap-8 md:grid-cols-4"><div><Logo /><p className="mt-5 text-sm leading-6 text-slate-300">Velkoobchod elektroinstalačního materiálu pro firmy, stavby a řemeslníky v Dobříši.</p></div><div><h2 className="font-black uppercase text-[#FACC15]">Kontakt</h2><p className="mt-4 text-sm leading-6 text-slate-300">{contact.addressLine}<br />{contact.zipCity}<br />{contact.phone}<br />{contact.email}</p></div><div><h2 className="font-black uppercase text-[#FACC15]">Otevírací doba</h2><ul className="mt-4 space-y-2 text-sm text-slate-300">{contact.hours.map((hour) => <li key={hour}>{hour}</li>)}</ul></div><nav aria-label="Odkazy ve footeru"><h2 className="font-black uppercase text-[#FACC15]">Odkazy</h2><div className="mt-4 flex flex-col gap-2 text-sm text-slate-300">{navItems.map((item) => <a className="focus-ring rounded-sm hover:text-[#FACC15]" key={item.href} href={assetPath(item.href)}>{item.label}</a>)}</div></nav></div>
      <div className="section-shell mt-10 border-t border-white/10 pt-6 text-sm text-slate-400">© 2026 ELDOR. Všechna práva vyhrazena.</div>
    </footer>
  );
}
