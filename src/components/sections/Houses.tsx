import { HOUSES } from "@/data/houses";
import HouseCard from "../HouseCard";

export default function Houses() {
  return (
    <section id="domy" className="section-pad">
      <div className="shell">
        <div className="text-center">
          <span className="eyebrow">Wybrane domy</span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-[color:var(--color-ink)]">
            Znajdź swój idealny dom
          </h2>
        </div>

        <div className="mt-10 md:mt-14 grid sm:grid-cols-2 gap-x-6 md:gap-x-8 gap-y-10 md:gap-y-12 max-w-5xl mx-auto">
          {HOUSES.map((house) => (
            <HouseCard key={house.id} house={house} />
          ))}
        </div>
      </div>
    </section>
  );
}
