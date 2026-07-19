export function ClosurePopup() {
  return (
    <div className="closure-popup fixed inset-0 z-[80] flex items-center justify-center bg-slate-950/55 px-4 py-8 backdrop-blur-sm">
      <section
        aria-labelledby="closure-popup-title"
        aria-modal="true"
        role="dialog"
        className="relative w-full max-w-md rounded-lg border border-yellow-300/70 bg-white p-6 text-center shadow-2xl shadow-slate-950/35"
      >
        <button
          type="button"
          aria-label="Zavřít upozornění"
          data-close-popup="closure"
          className="focus-ring absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-md text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
        >
          <span aria-hidden="true" className="text-2xl leading-none">×</span>
        </button>
        <p className="text-sm font-extrabold uppercase tracking-wide text-[#F97316]">Upozornění</p>
        <h2 id="closure-popup-title" className="mt-3 text-2xl font-black leading-tight text-[#07111f]">
          Dne 6. 7. 2026 budeme mít ZAVŘENO.
        </h2>
      </section>
      <script
        dangerouslySetInnerHTML={{
          __html:
            "document.addEventListener('click',function(event){var button=event.target.closest('[data-close-popup=closure]');if(button){var popup=button.closest('.closure-popup');if(popup)popup.remove();}});",
        }}
      />
    </div>
  );
}
