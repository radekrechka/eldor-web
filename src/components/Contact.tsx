"use client";

import { FormEvent, useState } from "react";
import { ExternalLink, Mail, MapPin, Phone } from "lucide-react";
import { contact } from "@/data/site";

export function Contact() {
  const [submitted, setSubmitted] = useState(false);
  function onSubmit(event: FormEvent<HTMLFormElement>) { event.preventDefault(); setSubmitted(true); }
  return (
    <section id="kontakt" className="bg-white py-20">
      <div className="section-shell"><div className="grid gap-10 lg:grid-cols-[.85fr_1.15fr]">
        <div className="rounded-md bg-[#07111f] p-7 text-white sm:p-9"><h2 className="text-3xl font-black uppercase sm:text-4xl">Kontakt</h2><div className="mt-3 h-1 w-20 bg-[#FACC15]" /><div className="mt-8 space-y-5 text-slate-200"><p className="flex gap-3"><MapPin className="h-5 w-5 shrink-0 text-[#FACC15]" /><span><strong className="block text-white">{contact.company}</strong>{contact.addressLine}<br />{contact.zipCity}</span></p><a className="focus-ring flex gap-3 rounded-sm hover:text-[#FACC15]" href={`tel:${contact.phone.replaceAll(" ", "")}`}><Phone className="h-5 w-5 text-[#FACC15]" />{contact.phone}</a><a className="focus-ring flex gap-3 rounded-sm hover:text-[#FACC15]" href={`mailto:${contact.email}`}><Mail className="h-5 w-5 text-[#FACC15]" />{contact.email}</a></div><h3 className="mt-9 font-black uppercase text-[#FACC15]">Otevírací doba</h3><ul className="mt-3 space-y-2 text-slate-200">{contact.hours.map((hour) => <li key={hour}>{hour}</li>)}</ul><div className="mt-8 rounded-md border border-white/15 bg-white/5 p-5"><p className="text-sm text-slate-200">Zde bude mapa s umístěním firmy ELDOR v Dobříši.</p><a href={contact.mapsUrl} target="_blank" rel="noreferrer" className="focus-ring mt-4 inline-flex items-center gap-2 rounded-md border border-[#FACC15] px-4 py-3 text-sm font-extrabold uppercase text-[#FACC15] hover:bg-[#FACC15] hover:text-[#020617]">Zobrazit na mapě <ExternalLink className="h-4 w-4" /></a></div></div>
        <form onSubmit={onSubmit} className="rounded-md border border-slate-200 bg-[#F8FAFC] p-6 shadow-sm sm:p-8"><h3 className="text-2xl font-black text-[#111827]">Odeslat poptávku</h3><p className="mt-2 text-[#475569]">Napište, jaký materiál potřebujete. Komponenta je připravena pro pozdější napojení na API route nebo externí formulářovou službu.</p><div className="mt-6 grid gap-4 sm:grid-cols-2"><Field label="Jméno a příjmení" name="name" required /><Field label="Firma" name="company" /><Field label="E-mail" name="email" type="email" required /><Field label="Telefon" name="phone" type="tel" /></div><label className="mt-4 block text-sm font-bold text-[#111827]">Text poptávky<textarea name="message" required rows={6} className="focus-ring mt-2 w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-base text-[#111827]" /></label><button className="focus-ring mt-6 rounded-md bg-[#F97316] px-6 py-4 font-extrabold uppercase text-white transition hover:-translate-y-0.5 hover:bg-[#FACC15] hover:text-[#020617]" type="submit">Odeslat poptávku</button>{submitted && <p role="status" className="mt-4 rounded-md border border-green-200 bg-green-50 px-4 py-3 font-bold text-green-800">Děkujeme, vaše poptávka byla připravena k odeslání.</p>}</form>
      </div></div>
    </section>
  );
}

function Field({ label, name, type = "text", required = false }: { label: string; name: string; type?: string; required?: boolean }) {
  return <label className="block text-sm font-bold text-[#111827]">{label}<input name={name} type={type} required={required} className="focus-ring mt-2 w-full rounded-md border border-slate-300 bg-white px-4 py-3 text-base text-[#111827]" /></label>;
}
