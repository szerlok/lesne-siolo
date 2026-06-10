import { PinIcon, HouseIcon, TreeIcon } from "../Icons";

const FEATURES = [
  {
    icon: PinIcon,
    title: "Spokojna lokalizacja",
    description:
      "Kameralne osiedle w Czeszowie, z dala od zgiełku miasta, z szybkim dojazdem do Wrocławia.",
  },
  {
    icon: HouseIcon,
    title: "Nowoczesna architektura",
    description:
      "Funkcjonalne domy w ponadczasowej stylistyce, zaprojektowane z myślą o komforcie i estetyce.",
  },
  {
    icon: TreeIcon,
    title: "Blisko natury",
    description:
      "Otoczenie zieleni, lasów, łąk i terenów rekreacyjnych — idealne miejsce dla rodzin i osób ceniących spokój.",
  },
];

export default function Features() {
  return (
    <section className="shell -mt-10 md:-mt-16 relative z-10">
      <div className="grid md:grid-cols-3 gap-4 md:gap-5">
        {FEATURES.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="card px-6 py-7 md:px-7 md:py-8 flex gap-5 items-start"
          >
            <span className="shrink-0 inline-flex items-center justify-center w-11 h-11 rounded-full bg-[color:var(--color-cream-soft)] text-[color:var(--color-forest)]">
              <Icon size={22} />
            </span>
            <div>
              <h3 className="font-display text-xl md:text-2xl text-[color:var(--color-ink)] leading-tight">
                {title}
              </h3>
              <p className="mt-2 text-sm md:text-[0.95rem] text-[color:var(--color-ink-soft)] leading-relaxed">
                {description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
