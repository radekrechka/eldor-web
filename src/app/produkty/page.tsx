import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { ProductCatalog } from "@/components/ProductCatalog";
import { TopBar } from "@/components/TopBar";

export const metadata: Metadata = {
  title: "Produkty skladem | ELDOR Elektro Dobříš",
  description: "Aktuální katalog elektroinstalačního materiálu skladem v ELDOR Dobříš. Vyhledávání, filtry a ceny bez DPH i s DPH.",
};

export default function ProductsPage() {
  return <><TopBar /><Header /><main><section className="relative overflow-hidden bg-[#020617] text-white"><div className="technical-grid absolute inset-0 opacity-50" aria-hidden /><div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_15%,rgba(250,204,21,.22),transparent_34%)]" aria-hidden /><div className="section-shell relative py-14"><p className="mb-3 text-sm font-black uppercase tracking-[.11em] text-[#FACC15]">Aktuální nabídka skladu</p><h1 className="text-4xl font-black leading-tight sm:text-5xl">Produkty skladem</h1><p className="mt-4 max-w-3xl text-lg leading-8 text-slate-300">Vyhledejte elektroinstalační materiál podle názvu, katalogového čísla nebo čárového kódu. U každé položky vidíte aktuální množství a cenu bez DPH i s DPH.</p></div></section><ProductCatalog /></main><Footer /></>;
}
