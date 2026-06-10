import Link from "next/link";
import Logo from "./Logo";
import {
  FacebookIcon,
  InstagramIcon,
  MailIcon,
  PhoneIcon,
  PinIcon,
} from "./Icons";
import { PHONE_DISPLAY, PHONE_HREF, EMAIL } from "@/data/contact";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="mt-auto border-t border-[color:var(--color-line)] bg-[color:var(--color-cream)]">
      <div className="shell py-8 md:py-10 grid md:grid-cols-[auto_1fr_auto] gap-6 md:gap-10 items-center">
        <Logo />
        <div className="flex flex-wrap items-center gap-x-7 gap-y-3 text-sm text-[color:var(--color-ink-soft)] md:justify-center">
          <a
            href={PHONE_HREF}
            className="inline-flex items-center gap-2 hover:text-[color:var(--color-forest)]"
          >
            <PhoneIcon /> {PHONE_DISPLAY}
          </a>
          <a
            href={`mailto:${EMAIL}`}
            className="inline-flex items-center gap-2 hover:text-[color:var(--color-forest)]"
          >
            <MailIcon /> {EMAIL}
          </a>
          <span className="inline-flex items-center gap-2">
            <PinIcon size={16} /> Czeszów, gm. Zawonia
          </span>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-sm text-[color:var(--color-ink-soft)]">
            Znajdź nas
          </span>
          <a
            aria-label="Facebook"
            href="https://facebook.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[color:var(--color-line)] text-[color:var(--color-forest)] hover:bg-[color:var(--color-cream-soft)]"
          >
            <FacebookIcon size={15} />
          </a>
          <a
            aria-label="Instagram"
            href="https://instagram.com"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[color:var(--color-line)] text-[color:var(--color-forest)] hover:bg-[color:var(--color-cream-soft)]"
          >
            <InstagramIcon size={16} />
          </a>
        </div>
      </div>
      <div className="border-t border-[color:var(--color-line)]/70">
        <div className="shell py-4 flex flex-wrap justify-between items-center gap-2 text-xs text-[color:var(--color-muted)]">
          <span>© {year} Leśne Sioło. Wszelkie prawa zastrzeżone.</span>
          <span className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <Link
              href="/polityka-prywatnosci"
              className="hover:text-[color:var(--color-forest)]"
            >
              Polityka prywatności
            </Link>
            <Link
              href="/regulamin"
              className="hover:text-[color:var(--color-forest)]"
            >
              Regulamin
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
}
