"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const STORAGE_KEY = "ls-cookie-consent";

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setVisible(true);
    } catch {
      setVisible(true);
    }
  }, []);

  function accept() {
    try {
      localStorage.setItem(STORAGE_KEY, "1");
    } catch {}
    setVisible(false);
  }

  if (!visible) return null;

  return (
    <div className="fixed inset-x-3 bottom-3 z-50 md:inset-x-auto md:right-5 md:bottom-5 md:max-w-md">
      <div className="card px-5 py-4 shadow-xl flex flex-col gap-3">
        <p className="text-sm text-[color:var(--color-ink-soft)] leading-relaxed">
          Używamy wyłącznie plików cookies niezbędnych do prawidłowego działania
          strony. Korzystając z serwisu akceptujesz{" "}
          <Link
            href="/polityka-prywatnosci"
            className="underline hover:text-[color:var(--color-forest)]"
          >
            politykę prywatności
          </Link>
          .
        </p>
        <div className="flex items-center gap-2 self-end">
          <button
            type="button"
            onClick={accept}
            className="btn-primary !py-2 !px-4 text-sm"
          >
            <span>Rozumiem</span>
          </button>
        </div>
      </div>
    </div>
  );
}
