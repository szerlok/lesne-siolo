import Link from "next/link";
import { ArrowRight, MailIcon, PhoneIcon, PinIcon } from "../Icons";
import { PHONE_DISPLAY, PHONE_HREF, EMAIL } from "@/data/contact";

export default function Contact() {
  return (
    <section id="kontakt" className="pb-16 md:pb-20">
      <div className="shell">
        <div className="grid md:grid-cols-[1fr_1.1fr] gap-8 md:gap-12 items-center">
          <div>
            <span className="eyebrow">Kontakt</span>
            <h2 className="mt-3 font-display text-3xl md:text-4xl text-[color:var(--color-ink)]">
              Porozmawiajmy o Twoim domu
            </h2>
            <p className="mt-4 text-[color:var(--color-ink-soft)] leading-relaxed max-w-md">
              Zadzwoń lub napisz — chętnie opowiemy o dostępnych domach,
              warunkach zakupu i umówimy prezentację osiedla na żywo.
            </p>
            <p className="mt-3 inline-flex items-center gap-2 text-sm text-[color:var(--color-ink-soft)]">
              <PinIcon size={16} /> Czeszów, gm. Zawonia
            </p>
          </div>

          <div className="grid gap-4">
            <a
              href={PHONE_HREF}
              className="card group px-6 py-5 flex items-center gap-4 transition-colors hover:border-[color:var(--color-forest)]"
            >
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[color:var(--color-cream-soft)] text-[color:var(--color-forest)] border border-[color:var(--color-line)] shrink-0">
                <PhoneIcon size={20} />
              </span>
              <span className="min-w-0">
                <span className="block text-xs uppercase tracking-[0.14em] text-[color:var(--color-muted)]">
                  Telefon
                </span>
                <span className="block font-display text-2xl text-[color:var(--color-ink)] leading-tight">
                  {PHONE_DISPLAY}
                </span>
              </span>
              <ArrowRight className="ml-auto text-[color:var(--color-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[color:var(--color-forest)]" />
            </a>

            <a
              href={`mailto:${EMAIL}`}
              className="card group px-6 py-5 flex items-center gap-4 transition-colors hover:border-[color:var(--color-forest)]"
            >
              <span className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[color:var(--color-cream-soft)] text-[color:var(--color-forest)] border border-[color:var(--color-line)] shrink-0">
                <MailIcon size={20} />
              </span>
              <span className="min-w-0">
                <span className="block text-xs uppercase tracking-[0.14em] text-[color:var(--color-muted)]">
                  E-mail
                </span>
                <span className="block font-display text-2xl text-[color:var(--color-ink)] leading-tight break-all">
                  {EMAIL}
                </span>
              </span>
              <ArrowRight className="ml-auto text-[color:var(--color-muted)] transition-transform group-hover:translate-x-1 group-hover:text-[color:var(--color-forest)]" />
            </a>

            <p className="text-xs text-[color:var(--color-muted)] leading-relaxed">
              Kontaktując się z nami akceptujesz{" "}
              <Link
                href="/polityka-prywatnosci"
                className="underline hover:text-[color:var(--color-forest)]"
              >
                politykę prywatności
              </Link>{" "}
              oraz{" "}
              <Link
                href="/regulamin"
                className="underline hover:text-[color:var(--color-forest)]"
              >
                regulamin
              </Link>
              .
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
