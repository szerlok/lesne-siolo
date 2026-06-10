import Link from "next/link";
import { ArrowRight, CalendarIcon } from "../Icons";

// Akwarela na całą szerokość jako tło; napisy na górze, a pod nimi gradient
// (kremowy → przezroczysty), żeby tekst był czytelny, a reszta rysunku jasna.
// Plik tła leży w public/tlo.jpg.
export default function Hero() {
  return (
    <section id="start" className="relative overflow-hidden">
      <div className="shell pt-6 md:pt-10 pb-4 md:pb-6">
        <div
          className="relative rounded-[28px] overflow-hidden bg-[color:var(--color-cream-deep)] min-h-[540px] md:min-h-[640px] lg:min-h-[700px] bg-no-repeat bg-cover bg-center flex items-center"
          style={{ backgroundImage: "url('/tlo.jpg')" }}
        >
          {/* Gradient od lewej do prawej — pod napisami, prawa część rysunku jasna */}
          <div className="absolute inset-y-0 left-0 w-4/5 md:w-3/5 bg-gradient-to-r from-[color:var(--color-cream-soft)] via-[color:var(--color-cream-soft)]/80 to-transparent" />

          {/* Napisy po lewej, wyśrodkowane w pionie */}
          <div className="relative px-6 md:px-12 lg:px-16 py-14 max-w-xl">
            <span className="eyebrow">Osiedle Leśne Sioło · Czeszów</span>

            <h1 className="mt-4 font-script font-normal text-[color:var(--color-forest)] leading-[0.98]">
              <span className="block text-[3.4rem] sm:text-7xl md:text-8xl">
                Zamieszkaj
              </span>
              <span className="block text-[3.4rem] sm:text-7xl md:text-8xl -mt-2">
                bliżej natury
              </span>
            </h1>

            <p className="mt-5 max-w-md text-[1.02rem] md:text-lg text-[color:var(--color-ink-soft)] leading-relaxed">
              Kameralne osiedle domów w Czeszowie.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href="/#domy" className="btn-primary">
                <span>Poznaj domy</span>
                <ArrowRight />
              </Link>
              <Link href="/#kontakt" className="btn-secondary">
                <span>Umów prezentację</span>
                <CalendarIcon />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
