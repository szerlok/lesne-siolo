import Link from "next/link";
import Image from "next/image";
import { HOUSES, type House } from "@/data/houses";

const GALLERY_IDS = ["2a", "5b", "2b", "1b"];

const GALLERY_HOUSES = GALLERY_IDS.map(
  (id) => HOUSES.find((h) => h.id === id)
).filter((h): h is House => Boolean(h && h.photo));

export default function Gallery() {
  return (
    <section id="galeria" className="pb-10 md:pb-14">
      <div className="shell">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-4">
          {GALLERY_HOUSES.map((house) => (
            <Link
              key={house.id}
              href={`/domy/${house.id}`}
              aria-label={`Zobacz dom ${house.tree} (${house.name})`}
              className="group relative aspect-[4/3] rounded-2xl overflow-hidden bg-[color:var(--color-cream-deep)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-forest)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-cream)]"
            >
              <Image
                src={house.photo as string}
                alt={`${house.tree} (${house.name})`}
                fill
                sizes="(max-width: 640px) 50vw, 25vw"
                className="object-cover transition-transform duration-500 group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[color:var(--color-ink)]/55 via-transparent to-transparent" />
              <div className="absolute bottom-3 left-3 flex items-baseline gap-2">
                <span className="font-display text-lg text-[color:var(--color-cream-soft)] leading-none drop-shadow">
                  {house.tree}
                </span>
                <span className="text-[0.7rem] text-[color:var(--color-cream-soft)]/85">
                  ({house.name})
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
