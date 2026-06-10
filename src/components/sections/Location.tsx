import { CarIcon, SchoolIcon, ShopIcon, TreeIcon, ArrowRight } from "../Icons";

const ROWS = [
  { icon: CarIcon, label: "Wrocław", time: "ok. 45 min" },
  { icon: SchoolIcon, label: "Szkoła podstawowa w Czeszowie", time: "1–5 min" },
  { icon: ShopIcon, label: "Sklepy i usługi / centrum Zawoni", time: "8 min" },
  { icon: TreeIcon, label: "Tereny zielone i rekreacyjne", time: "1–5 min" },
];

// Lokalizacja osiedla — współrzędne pinezki z mapy dewelopera (Czeszów,
// gm. Zawonia). Używamy ich do osadzenia mapy Google oraz linku „otwórz w mapach".
const LAT = 51.380337;
const LNG = 17.241135;
const MAPS_EMBED = `https://www.google.com/maps?q=${LAT},${LNG}&z=15&output=embed`;
const MAPS_LINK = `https://www.google.com/maps/search/?api=1&query=${LAT},${LNG}`;

export default function Location() {
  return (
    <section id="lokalizacja" className="section-pad">
      <div className="shell grid md:grid-cols-2 gap-8 md:gap-12 items-start">
        <div>
          <h2 className="font-display text-4xl md:text-5xl text-[color:var(--color-ink)]">
            Lokalizacja
          </h2>
          <p className="mt-5 text-[color:var(--color-ink-soft)] leading-relaxed max-w-md">
            Czeszów, gm. Zawonia — doskonałe połączenie bliskości natury
            i wygodnego dojazdu do miasta.
          </p>

          <ul className="mt-8 space-y-4">
            {ROWS.map(({ icon: Icon, label, time }) => (
              <li
                key={label}
                className="flex items-center gap-3 text-[0.92rem] text-[color:var(--color-ink-soft)]"
              >
                <Icon
                  size={20}
                  className="text-[color:var(--color-forest)] shrink-0"
                />
                <span className="shrink-0">{label}</span>
                <span className="divider-dotted" />
                <span className="font-medium text-[color:var(--color-ink)] shrink-0">
                  {time}
                </span>
              </li>
            ))}
          </ul>

          <a
            href={MAPS_LINK}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary mt-8 inline-flex"
          >
            <span>Otwórz w Google Maps</span>
            <ArrowRight />
          </a>
        </div>

        <div className="relative aspect-[5/4] md:aspect-[6/5] rounded-2xl overflow-hidden border border-[color:var(--color-line)] bg-[color:var(--color-cream-deep)]">
          <iframe
            src={MAPS_EMBED}
            title="Mapa lokalizacji osiedla Leśne Sioło w Czeszowie"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            allowFullScreen
            className="absolute inset-0 w-full h-full border-0"
          />
        </div>
      </div>
    </section>
  );
}
