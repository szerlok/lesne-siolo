import Link from "next/link";
import Image from "next/image";
import HouseIllustration from "./HouseIllustration";
import { ArrowRight } from "./Icons";
import { ESTATE_PLOT_AREA, type House } from "@/data/houses";

const statusColor: Record<House["status"], string> = {
  "dostępny":
    "bg-[color:var(--color-cream-soft)] text-[color:var(--color-forest)] border-[color:var(--color-line)]",
  "rezerwacja":
    "bg-[#efe6cf] text-[color:var(--color-bark)] border-[color:var(--color-line)]",
  "sprzedany":
    "bg-[#dcd4bc] text-[color:var(--color-muted)] border-[color:var(--color-line)]",
};

export default function HouseCard({ house }: { house: House }) {
  return (
    <Link
      href={`/domy/${house.id}`}
      aria-label={`Zobacz szczegóły domu ${house.tree} (${house.name})`}
      className="group flex flex-col focus:outline-none focus-visible:ring-2 focus-visible:ring-[color:var(--color-forest)] focus-visible:ring-offset-2 focus-visible:ring-offset-[color:var(--color-cream)] rounded-2xl"
    >
      <article className="flex flex-col">
        <div className="relative rounded-2xl overflow-hidden aspect-[4/3] bg-[color:var(--color-cream-deep)]">
          {house.photo ? (
            <Image
              src={house.photo}
              alt={`${house.tree} (${house.name})`}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
          ) : (
            <HouseIllustration
              id={house.id}
              floors={house.floors}
              className="absolute inset-0 w-full h-full transition-transform duration-500 group-hover:scale-[1.04]"
            />
          )}

          <div className="absolute inset-0 bg-[color:var(--color-ink)]/0 transition-colors duration-300 group-hover:bg-[color:var(--color-ink)]/15" />

          <div className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-full bg-[color:var(--color-cream-soft)]/95 backdrop-blur-sm px-3 py-1 text-xs font-medium border border-[color:var(--color-line)]">
            <span className="font-display text-[color:var(--color-ink)] text-sm leading-none">
              {house.tree}
            </span>
            <span className="text-[color:var(--color-muted)] text-[0.68rem]">
              ({house.name})
            </span>
          </div>

          <span
            className={`absolute top-3 right-3 inline-flex items-center rounded-full px-2.5 py-1 text-[0.68rem] font-medium border capitalize ${statusColor[house.status]}`}
          >
            {house.status}
          </span>

          <span className="absolute bottom-3 left-1/2 -translate-x-1/2 inline-flex items-center gap-2 rounded-full bg-[color:var(--color-forest)] text-[color:var(--color-cream-soft)] px-4 py-1.5 text-xs font-medium border border-[color:var(--color-forest)] shadow-lg opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0 whitespace-nowrap">
            <span>Zobacz szczegóły</span>
            <ArrowRight size={13} />
          </span>
        </div>

        <div className="mt-3 flex items-baseline gap-2">
          <h3 className="font-display text-2xl text-[color:var(--color-ink)] leading-none">
            {house.tree}
          </h3>
          <span className="text-sm text-[color:var(--color-muted)]">
            ({house.name})
          </span>
        </div>

        <div className="mt-2 flex items-center gap-3 text-sm text-[color:var(--color-ink-soft)]">
          <span className="font-medium text-[color:var(--color-ink)]">
            {house.area.toString().replace(".", ",")} m²
          </span>
          <span className="text-[color:var(--color-muted)]">·</span>
          <span>{house.rooms} pokoje</span>
          <span className="text-[color:var(--color-muted)]">·</span>
          <span>działka osiedl. {ESTATE_PLOT_AREA} m²</span>
        </div>

        <span className="mt-3 self-start inline-flex items-center gap-2 rounded-full bg-[color:var(--color-cream-soft)] text-[color:var(--color-forest)] border border-[color:var(--color-line)] px-3.5 py-1.5 text-xs font-medium transition-colors duration-200 group-hover:bg-[color:var(--color-forest)] group-hover:text-[color:var(--color-cream-soft)] group-hover:border-[color:var(--color-forest)]">
          <span>Zobacz szczegóły</span>
          <ArrowRight size={13} />
        </span>
      </article>
    </Link>
  );
}
