import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { PHONE_DISPLAY, EMAIL } from "@/data/contact";

export const metadata: Metadata = {
  title: "Polityka prywatności",
  description:
    "Polityka prywatności serwisu Leśne Sioło — informacje o przetwarzaniu danych osobowych zgodnie z RODO.",
};

export default function PrivacyPage() {
  return (
    <>
      <Navbar />
      <main className="shell py-12 md:py-16 max-w-3xl">
        <h1 className="font-display text-4xl md:text-5xl text-[color:var(--color-ink)]">
          Polityka prywatności
        </h1>
        <p className="mt-4 text-[color:var(--color-ink-soft)] leading-relaxed">
          Niniejszy dokument określa zasady przetwarzania danych osobowych
          użytkowników serwisu lesnesiolo.pl zgodnie z Rozporządzeniem
          Parlamentu Europejskiego i Rady (UE) 2016/679 (RODO).
        </p>

        <h2 className="mt-10 font-display text-2xl text-[color:var(--color-ink)]">
          1. Administrator danych
        </h2>
        <p className="mt-3 text-[color:var(--color-ink-soft)] leading-relaxed">
          Administratorem danych jest deweloper osiedla Leśne Sioło z siedzibą
          w Czeszowie. Kontakt: {EMAIL}, tel. {PHONE_DISPLAY}.
        </p>

        <h2 className="mt-8 font-display text-2xl text-[color:var(--color-ink)]">
          2. Cel i podstawa przetwarzania
        </h2>
        <p className="mt-3 text-[color:var(--color-ink-soft)] leading-relaxed">
          Dane przekazane podczas kontaktu telefonicznego lub mailowego
          przetwarzamy wyłącznie w celu udzielenia odpowiedzi i obsługi
          zapytania ofertowego (art. 6 ust. 1 lit. b oraz f RODO).
        </p>

        <h2 className="mt-8 font-display text-2xl text-[color:var(--color-ink)]">
          3. Okres przechowywania
        </h2>
        <p className="mt-3 text-[color:var(--color-ink-soft)] leading-relaxed">
          Dane przechowujemy przez okres niezbędny do prowadzenia
          korespondencji, nie dłużej niż 24 miesiące od ostatniego kontaktu.
        </p>

        <h2 className="mt-8 font-display text-2xl text-[color:var(--color-ink)]">
          4. Prawa użytkownika
        </h2>
        <p className="mt-3 text-[color:var(--color-ink-soft)] leading-relaxed">
          Masz prawo dostępu do swoich danych, ich sprostowania, usunięcia,
          ograniczenia przetwarzania, przenoszenia oraz wniesienia sprzeciwu.
          W celu skorzystania z tych praw napisz na {EMAIL}.
        </p>

        <h2 className="mt-8 font-display text-2xl text-[color:var(--color-ink)]">
          5. Pliki cookies
        </h2>
        <p className="mt-3 text-[color:var(--color-ink-soft)] leading-relaxed">
          Serwis wykorzystuje wyłącznie pliki cookies niezbędne do działania
          strony. Nie używamy cookies marketingowych ani trackerów stron
          trzecich bez Twojej zgody.
        </p>
      </main>
      <Footer />
    </>
  );
}
