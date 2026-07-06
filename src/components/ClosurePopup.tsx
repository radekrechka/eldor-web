"use client";

import { X } from "lucide-react";
import { useState } from "react";

export function ClosurePopup() {
  const [open, setOpen] = useState(true);

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/55 px-4 py-8 backdrop-blur-sm">
      <section
        aria-labelledby="closure-popup-title"
        aria-modal="true"
        role="dialog"
        className="relative w-full max-w-md rounded-lg border border-yellow-300/70 bg-white p-6 text-center shadow-2xl shadow-slate-950/35"
      >
        <button
          type="button"
          aria-label="Zavřít upozornění"
          onClick={() => setOpen(false)}
          className="focus-ring absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
        >
          <X aria-hidden="true" size={20} />
        </button>
        <p className="text-sm font-extrabold uppercase tracking-wide text-[#F97316]">Upozornění</p>
        <h2 id="closure-popup-title" className="mt-3 text-2xl font-black leading-tight text-[#07111f]">
          Dne 6. 7. 2026 budeme mít ZAVŘENO.
        </h2>
      </section>
    </div>
  );
}
