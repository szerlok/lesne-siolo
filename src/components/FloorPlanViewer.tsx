"use client";

import { useEffect, useState } from "react";

type Plan = { label: string; file: string };

export default function FloorPlanViewer({ plans }: { plans: Plan[] }) {
  const [active, setActive] = useState<Plan | null>(null);

  // Blokujemy scroll tła i obsługujemy Esc, gdy modal jest otwarty.
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActive(null);
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [active]);

  return (
    <>
      <div className="grid grid-cols-2 gap-4">
        {plans.map((plan) => (
          <button
            key={plan.file}
            type="button"
            onClick={() => setActive(plan)}
            className="group text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-forest)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-cream)] rounded-xl"
            aria-label={`Otwórz podgląd: ${plan.label}`}
          >
            <div className="relative aspect-[5/3] rounded-xl overflow-hidden border border-[color:var(--color-line)] bg-white">
              <iframe
                src={`${plan.file}#toolbar=0&navpanes=0&scrollbar=0&view=FitH`}
                title={plan.label}
                loading="lazy"
                className="absolute inset-0 w-full h-full pointer-events-none"
              />
              {/* warstwa klikalna + hover */}
              <div className="absolute inset-0 bg-[color:var(--color-ink)]/0 transition-colors duration-300 group-hover:bg-[color:var(--color-ink)]/10" />
              <span className="absolute bottom-2 right-2 inline-flex items-center gap-1.5 rounded-full bg-[color:var(--color-forest)] text-[color:var(--color-cream-soft)] px-3 py-1 text-[0.7rem] font-medium opacity-0 translate-y-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
                Powiększ
                <ExpandIcon />
              </span>
            </div>
            <p className="mt-2.5 text-sm font-medium uppercase tracking-[0.14em] text-[color:var(--color-ink-soft)]">
              {plan.label}
            </p>
          </button>
        ))}
      </div>

      {active && (
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 md:p-8 bg-[color:var(--color-ink)]/70 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={active.label}
          onClick={() => setActive(null)}
        >
          <div
            className="relative w-full max-w-4xl h-[88vh] bg-[color:var(--color-cream-soft)] rounded-2xl overflow-hidden shadow-2xl flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-3 px-5 py-3.5 border-b border-[color:var(--color-line)]">
              <h3 className="font-display text-xl text-[color:var(--color-ink)]">
                {active.label}
              </h3>
              <div className="flex items-center gap-2">
                <a
                  href={active.file}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[color:var(--color-line)] px-3.5 py-1.5 text-sm text-[color:var(--color-ink-soft)] hover:text-[color:var(--color-forest)] hover:border-[color:var(--color-forest)] transition"
                >
                  Pobierz PDF
                </a>
                <button
                  type="button"
                  aria-label="Zamknij podgląd"
                  onClick={() => setActive(null)}
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[color:var(--color-line)] text-[color:var(--color-ink-soft)] hover:text-[color:var(--color-forest)] hover:border-[color:var(--color-forest)] transition"
                >
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
                    <path
                      d="M6 6l12 12M18 6 6 18"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
            <iframe
              src={`${active.file}#view=FitH`}
              title={active.label}
              className="flex-1 w-full border-0 bg-[color:var(--color-cream-deep)]"
            />
          </div>
        </div>
      )}
    </>
  );
}

function ExpandIcon() {
  return (
    <svg width="12" height="12" viewBox="0 0 24 24" fill="none">
      <path
        d="M9 3H3v6M15 3h6v6M3 15v6h6M21 15v6h-6"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
