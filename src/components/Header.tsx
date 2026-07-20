"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navItems } from "@/data/site";
import { assetPath } from "@/lib/asset-path";
import { Logo } from "./Logo";
import { MobileMenu } from "./MobileMenu";

export function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#07111f]/95 text-white shadow-xl shadow-slate-950/20 backdrop-blur">
      <div className="section-shell flex h-20 items-center justify-between gap-5">
        <a href={assetPath("/")} aria-label="ELDOR úvod" className="focus-ring rounded-sm"><Logo /></a>
        <nav aria-label="Hlavní navigace" className="hidden items-center gap-7 text-sm font-bold uppercase tracking-wide lg:flex">
          {navItems.map((item) => <a key={item.href} className="focus-ring rounded-sm text-slate-100 transition hover:text-[#FACC15]" href={assetPath(item.href)}>{item.label}</a>)}
        </nav>
        <a href={assetPath("/#kontakt")} className="focus-ring hidden rounded-md bg-[#FACC15] px-5 py-3 text-sm font-extrabold uppercase text-[#020617] shadow-lg shadow-yellow-400/20 transition hover:-translate-y-0.5 hover:bg-[#F97316] lg:inline-flex">Poptat materiál</a>
        <button type="button" onClick={() => setOpen(!open)} className="focus-ring inline-flex h-11 w-11 items-center justify-center rounded-md border border-white/15 lg:hidden" aria-label={open ? "Zavřít menu" : "Otevřít menu"} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
      </div>
      <MobileMenu open={open} onNavigate={() => setOpen(false)} />
    </header>
  );
}
