import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PHONE_DISPLAY, EMAIL } from "@/data/contact";

export const metadata: Metadata = {
  title: "Regulamin",
  description:
    "Regulamin korzystania z serwisu internetowego osiedla Leśne Sioło w Czeszowie.",
};

export default function TermsPage() {
  return (
    <>
      <Navbar />
      <main className="shell py-12 md:py-16 max-w-3xl">
        <h1 className="font-display text-4xl md:text-5xl text-[color:var(--color-ink)]">
          Regulamin serwisu
        </h1>
        <p className="mt-4 text-[color:var(--color-ink-soft)] leading-relaxed">
          Niniejszy regulamin określa zasady korzystania z serwisu
          internetowego lesnesiolo.pl, prezentującego ofertę osiedla domów
          jednorodzinnych Leśne Sioło w Czeszowie (gm. Zawonia).
        </p>

        <h2 className="mt-10 font-display text-2xl text-[color:var(--color-ink)]">
          1. Postanowienia ogólne
        </h2>
        <p className="mt-3 text-[color:var(--color-ink-soft)] leading-relaxed">
          Serwis ma charakter informacyjny i służy prezentacji oferty osiedla
          Leśne Sioło. Korzystanie z serwisu jest bezpłatne i dobrowolne.
          Kontakt z administratorem możliwy jest pod numerem {PHONE_DISPLAY}{" "}
          oraz adresem {EMAIL}.
        </p>

        <h2 className="mt-8 font-display text-2xl text-[color:var(--color-ink)]">
          2. Charakter informacji
        </h2>
        <p className="mt-3 text-[color:var(--color-ink-soft)] leading-relaxed">
          Informacje zamieszczone w serwisie, w tym opisy domów, metraże,
          wizualizacje, rzuty oraz ceny, mają charakter poglądowy i nie
          stanowią oferty handlowej w rozumieniu art. 66 § 1 Kodeksu cywilnego.
          Szczegółowe warunki zakupu każdorazowo określa umowa zawierana w
          formie aktu notarialnego.
        </p>

        <h2 className="mt-8 font-display text-2xl text-[color:var(--color-ink)]">
          3. Prawa autorskie
        </h2>
        <p className="mt-3 text-[color:var(--color-ink-soft)] leading-relaxed">
          Wszystkie materiały opublikowane w serwisie (teksty, zdjęcia,
          grafiki, logo) są chronione prawem autorskim. Ich kopiowanie lub
          rozpowszechnianie bez zgody administratora jest zabronione.
        </p>

        <h2 className="mt-8 font-display text-2xl text-[color:var(--color-ink)]">
          4. Kontakt
        </h2>
        <p className="mt-3 text-[color:var(--color-ink-soft)] leading-relaxed">
          Kontakt w sprawach związanych z ofertą oraz działaniem serwisu odbywa
          się telefonicznie ({PHONE_DISPLAY}) lub mailowo ({EMAIL}). Zasady
          przetwarzania danych osobowych opisuje{" "}
          <a
            href="/polityka-prywatnosci"
            className="underline hover:text-[color:var(--color-forest)]"
          >
            polityka prywatności
          </a>
          .
        </p>

        <h2 className="mt-8 font-display text-2xl text-[color:var(--color-ink)]">
          5. Postanowienia końcowe
        </h2>
        <p className="mt-3 text-[color:var(--color-ink-soft)] leading-relaxed">
          Administrator zastrzega sobie prawo do zmiany treści serwisu oraz
          niniejszego regulaminu. W sprawach nieuregulowanych zastosowanie mają
          przepisy prawa polskiego.
        </p>
      </main>
      <Footer />
    </>
  );
}
