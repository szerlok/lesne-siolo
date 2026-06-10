"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import Logo from "./Logo";
import { CalendarIcon, ChevronDown } from "./Icons";

const LINKS = [
  { href: "/#start", label: "Start" },
  { href: "/#o-osiedlu", label: "O osiedlu" },
  { href: "/#domy", label: "Domy" },
  { href: "/#plan", label: "Plan" },
  { href: "/#lokalizacja", label: "Lokalizacja" },
  { href: "/#galeria", label: "Galeria" },
  { href: "/#kontakt", label: "Kontakt" },
];

export default function Navbar() {
  const [active, setActive] = useState<string>("start");
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 12);
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    return () => window.removeEventListener("scroll", handler);
  }, []);

  useEffect(() => {
    const ids = LINKS.map((l) => l.href.replace("/#", ""));
    const observers: IntersectionObserver[] = [];
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) setActive(id);
          });
        },
        { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 backdrop-blur-md ${
        scrolled
          ? "bg-[color:var(--color-cream-soft)]/90 shadow-[0_1px_0_rgba(0,0,0,0.04)]"
          : "bg-[color:var(--color-cream-soft)]/70"
      }`}
    >
      <div className="shell flex items-center justify-between py-4 md:py-5">
        <Logo />

        <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
          {LINKS.map((link) => {
            const id = link.href.replace("/#", "");
            return (
              <Link
                key={link.href}
                href={link.href}
                className="nav-link"
                data-active={active === id}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-3">
          <Link href="/#kontakt" className="btn-primary hidden md:inline-flex">
            <span>Umów prezentację</span>
            <CalendarIcon size={16} />
          </Link>
          <button
            type="button"
            aria-label="Otwórz menu"
            aria-expanded={open}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[color:var(--color-line)]"
            onClick={() => setOpen((o) => !o)}
          >
            <ChevronDown
              size={16}
              style={{
                transform: open ? "rotate(180deg)" : undefined,
                transition: "transform .2s",
              }}
            />
          </button>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-[color:var(--color-line)]/70 bg-[color:var(--color-cream-soft)]/95 backdrop-blur-md">
          <div className="shell py-4 flex flex-col gap-3">
            {LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="py-2 nav-link"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="/#kontakt"
              onClick={() => setOpen(false)}
              className="btn-primary self-start mt-2"
            >
              <span>Umów prezentację</span>
              <CalendarIcon size={16} />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
