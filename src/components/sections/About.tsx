import Link from "next/link";
import { HouseIcon, TreeIcon, WindowIcon, ArrowRight } from "../Icons";
import { STATS } from "@/data/houses";

export default function About() {
  const stats = [
    {
      icon: HouseIcon,
      value: String(STATS.houses),
      label: "domów",
      note: "kameralne osiedle\nw niskiej zabudowie",
    },
    {
      icon: TreeIcon,
      value: `${STATS.greenery}%`,
      label: "zieleni",
      note: "dużo przestrzeni\ni naturalnego otoczenia",
    },
    {
      icon: WindowIcon,
      value: STATS.roomsRange,
      label: "pokoi",
      note: "funkcjonalne układy\ndla całej rodziny",
    },
  ];

  return (
    <section id="o-osiedlu" className="section-pad !pt-6 md:!pt-8">
      <div className="shell grid md:grid-cols-[1.05fr_1.25fr] gap-10 md:gap-14 items-center">
        <div>
          <h2 className="font-display text-4xl md:text-5xl text-[color:var(--color-ink)]">
            O inwestycji
          </h2>
          <p className="mt-6 text-[1.02rem] text-[color:var(--color-ink-soft)] leading-relaxed max-w-md">
            Leśne Sioło to kameralne osiedle nowoczesnych domów
            jednorodzinnych w Czeszowie. Powstało z myślą o osobach, które
            pragną żyć bliżej natury, nie rezygnując z wygody i szybkiego
            dostępu do miasta.
          </p>
          <Link href="/#domy" className="btn-secondary mt-7">
            <span>Dowiedz się więcej</span>
            <ArrowRight />
          </Link>
        </div>

        <div className="card px-6 py-7 md:px-10 md:py-9">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {stats.map(({ icon: Icon, value, label, note }) => (
              <div key={label} className="flex items-start gap-4">
                <span className="shrink-0 inline-flex items-center justify-center w-10 h-10 rounded-full text-[color:var(--color-forest)]">
                  <Icon size={26} />
                </span>
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-3xl md:text-4xl text-[color:var(--color-ink)] leading-none">
                      {value}
                    </span>
                    <span className="text-xs uppercase tracking-[0.18em] text-[color:var(--color-muted)]">
                      {label}
                    </span>
                  </div>
                  <p className="mt-2 text-xs md:text-[0.78rem] text-[color:var(--color-ink-soft)] leading-snug whitespace-pre-line">
                    {note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
