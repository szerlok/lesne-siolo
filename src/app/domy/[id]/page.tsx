import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import HouseIllustration from "@/components/HouseIllustration";
import SiteMapMini from "@/components/SiteMapMini";
import FloorPlanViewer from "@/components/FloorPlanViewer";
import { ArrowRight, CalendarIcon } from "@/components/Icons";
import { HOUSES, STATUS_LABELS, ESTATE_PLOT_AREA } from "@/data/houses";

type Params = { id: string };

export function generateStaticParams() {
  return HOUSES.map((h) => ({ id: h.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { id } = await params;
  const house = HOUSES.find((h) => h.id === id);
  if (!house) return { title: "Nie znaleziono domu" };
  const title = `${house.tree} (${house.name}) — ${house.area} m²`;
  const url = `/domy/${house.id}`;
  const image = house.photo ?? "/tlo.jpg";
  return {
    title,
    description: house.shortDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: `${title} · Leśne Sioło`,
      description: house.shortDescription,
      url,
      siteName: "Leśne Sioło",
      locale: "pl_PL",
      images: [{ url: image, alt: `${house.tree} (${house.name})` }],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} · Leśne Sioło`,
      description: house.shortDescription,
      images: [image],
    },
  };
}

export default async function HousePage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { id } = await params;
  const house = HOUSES.find((h) => h.id === id);
  if (!house) notFound();

  const others = HOUSES.filter((h) => h.id !== house.id).slice(0, 3);

  return (
    <>
      <Navbar />
      <main>
        <section className="shell pt-6 md:pt-10 pb-10">
          <Link
            href="/#domy"
            className="inline-flex items-center gap-2 text-sm text-[color:var(--color-ink-soft)] hover:text-[color:var(--color-forest)]"
          >
            <ArrowRight size={14} style={{ transform: "rotate(180deg)" }} />
            <span>Wszystkie domy</span>
          </Link>

          <div className="mt-6 grid lg:grid-cols-[1.2fr_1fr] gap-8 lg:gap-12 items-start">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-[color:var(--color-cream-deep)]">
              {house.photo ? (
                <Image
                  src={house.photo}
                  alt={`${house.tree} (${house.name})`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
              ) : (
                <HouseIllustration
                  id={house.id}
                  floors={house.floors}
                  className="absolute inset-0 w-full h-full"
                />
              )}
            </div>

            <div>
              <span className="eyebrow">
                Status: {STATUS_LABELS[house.status]}
              </span>
              <h1 className="mt-3 font-display text-4xl md:text-5xl text-[color:var(--color-ink)]">
                {house.tree}
              </h1>
              <p className="mt-1 font-display text-xl md:text-2xl text-[color:var(--color-moss)] italic">
                ({house.name})
              </p>
              <p className="mt-4 text-[color:var(--color-ink-soft)] leading-relaxed">
                {house.shortDescription}
              </p>

              <dl className="mt-7 grid grid-cols-2 xl:grid-cols-4 gap-3">
                {[
                  {
                    label: "Powierzchnia",
                    value: house.area.toLocaleString("pl-PL"),
                    unit: "m²",
                  },
                  {
                    label: "Działka osiedlowa",
                    value: ESTATE_PLOT_AREA.toLocaleString("pl-PL"),
                    unit: "m²",
                  },
                  { label: "Pokoje", value: String(house.rooms) },
                  {
                    label: "Kondygnacje",
                    value:
                      house.floors === 1 ? "parter" : String(house.floors),
                  },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="card !rounded-xl px-3.5 py-3 min-w-0"
                  >
                    <dt className="text-[0.6rem] uppercase tracking-[0.14em] leading-tight text-[color:var(--color-muted)]">
                      {stat.label}
                    </dt>
                    <dd className="mt-1 font-sans text-xl md:text-2xl font-semibold text-[color:var(--color-ink)] leading-tight tracking-tight whitespace-nowrap">
                      {stat.value}
                      {stat.unit && (
                        <span className="ml-1 text-sm font-medium text-[color:var(--color-ink-soft)]">
                          {stat.unit}
                        </span>
                      )}
                    </dd>
                  </div>
                ))}
              </dl>

              <p className="mt-4 flex items-start gap-2.5 rounded-xl bg-[color:var(--color-cream-soft)] border border-[color:var(--color-line)] px-3.5 py-3 text-sm text-[color:var(--color-ink-soft)] leading-relaxed">
                <span className="mt-1.5 inline-block w-1.5 h-1.5 rounded-full bg-[color:var(--color-moss)] shrink-0" />
                <span>
                  Dom sprzedawany z udziałem we współwłasności działki
                  osiedlowej o powierzchni{" "}
                  <span className="font-medium text-[color:var(--color-ink)]">
                    {ESTATE_PLOT_AREA.toLocaleString("pl-PL")} m²
                  </span>{" "}
                  (teren do podziału między właścicieli).
                </span>
              </p>

              {house.price && (
                <p className="mt-5 text-[color:var(--color-ink-soft)]">
                  <span className="text-[color:var(--color-muted)] text-sm">
                    Cena:
                  </span>{" "}
                  <span className="font-medium text-[color:var(--color-ink)]">
                    {house.price}
                  </span>
                </p>
              )}

              <div className="mt-7 flex flex-wrap gap-3">
                <Link href="/#kontakt" className="btn-primary">
                  <span>Umów prezentację</span>
                  <CalendarIcon />
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="shell pb-14 grid md:grid-cols-2 gap-8 md:gap-12">
          <div>
            <h2 className="font-display text-3xl text-[color:var(--color-ink)]">
              Co znajdziesz w środku
            </h2>
            <ul className="mt-5 space-y-3">
              {house.features.map((f) => (
                <li
                  key={f}
                  className="flex items-start gap-3 text-[color:var(--color-ink-soft)]"
                >
                  <span className="mt-2 inline-block w-1.5 h-1.5 rounded-full bg-[color:var(--color-moss)]" />
                  <span>{f}</span>
                </li>
              ))}
            </ul>

            {house.plans && house.plans.length > 0 && (
              <div className="mt-10">
                <h2 className="font-display text-3xl text-[color:var(--color-ink)]">
                  Rzuty kondygnacji
                </h2>
                <div className="mt-5">
                  <FloorPlanViewer plans={house.plans} />
                </div>
              </div>
            )}
          </div>

          <div>
            <h2 className="font-display text-3xl text-[color:var(--color-ink)]">
              Układ pomieszczeń
            </h2>

            {house.floor_plans ? (
              <div className="mt-5 space-y-7">
                {house.floor_plans.map((fp) => (
                  <div key={fp.floor}>
                    <div className="flex items-baseline justify-between gap-3 pb-2 border-b border-[color:var(--color-line)]">
                      <span className="font-display text-xl text-[color:var(--color-ink)]">
                        {fp.floor}
                      </span>
                      <span className="text-xs uppercase tracking-[0.18em] text-[color:var(--color-muted)]">
                        {fp.area.toLocaleString("pl-PL")} m²
                      </span>
                    </div>
                    <ul className="mt-3 space-y-2.5 text-sm">
                      {fp.rooms.map((r) => (
                        <li
                          key={r.name}
                          className="flex items-center gap-3"
                        >
                          <span className="text-[color:var(--color-ink-soft)]">
                            {r.name}
                          </span>
                          <span className="divider-dotted" />
                          <span className="font-medium text-[color:var(--color-ink)]">
                            {r.area.toLocaleString("pl-PL")} m²
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <ul className="mt-5 space-y-3 text-sm">
                {house.rooms_detail.map((r) => (
                  <li key={r.name} className="flex items-center gap-3">
                    <span className="text-[color:var(--color-ink-soft)]">
                      {r.name}
                    </span>
                    <span className="divider-dotted" />
                    <span className="font-medium text-[color:var(--color-ink)]">
                      {r.area.toLocaleString("pl-PL")} m²
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        <section className="shell pb-14 md:pb-20">
          <div className="grid lg:grid-cols-[1fr_1.4fr] gap-8 lg:gap-12 items-start">
            <div>
              <span className="eyebrow">Plan osiedla</span>
              <h2 className="mt-3 font-display text-3xl md:text-4xl text-[color:var(--color-ink)]">
                Gdzie stoi {house.tree}?
              </h2>
              <p className="mt-4 text-[color:var(--color-ink-soft)] leading-relaxed max-w-md">
                Bieżący dom jest zaznaczony ciemnozielonym kolorem na planie.
                Kliknij dowolny inny domek, aby zobaczyć jego szczegóły.
              </p>
              <Link
                href="/#plan"
                className="btn-secondary mt-7 inline-flex"
              >
                <span>Pełny plan osiedla</span>
                <ArrowRight />
              </Link>
            </div>
            <SiteMapMini activeId={house.id} />
          </div>
        </section>

        <section className="shell pb-16 md:pb-20">
          <h2 className="font-display text-3xl text-[color:var(--color-ink)]">
            Zobacz też inne domy
          </h2>
          <div className="mt-6 grid sm:grid-cols-3 gap-x-6 gap-y-8">
            {others.map((o) => (
              <Link
                key={o.id}
                href={`/domy/${o.id}`}
                className="group block"
              >
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-[color:var(--color-cream-deep)]">
                  {o.photo ? (
                    <Image
                      src={o.photo}
                      alt={`${o.tree} (${o.name})`}
                      fill
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  ) : (
                    <HouseIllustration
                      id={o.id}
                      floors={o.floors}
                      className="absolute inset-0 w-full h-full transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                  )}
                </div>
                <div className="mt-3 flex items-baseline gap-2 text-sm">
                  <span className="font-display text-lg text-[color:var(--color-ink)] leading-none">
                    {o.tree}
                  </span>
                  <span className="text-[color:var(--color-muted)] text-xs">
                    ({o.name})
                  </span>
                  <span className="text-[color:var(--color-muted)]">·</span>
                  <span className="text-[color:var(--color-ink-soft)]">
                    {o.area} m²
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
