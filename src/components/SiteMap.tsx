"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import {
  HOUSES,
  STATUS_LABELS,
  ESTATE_PLOT_AREA,
  type House,
  type HouseStatus,
} from "@/data/houses";
import {
  HOUSE_SHAPES,
  SHAPE_BY_HOUSE_ID,
  SITE_MAP_BOUNDARY_PATH,
  SITE_MAP_VIEWBOX,
  SITE_MAP_ROTATED_VIEWBOX,
  SITE_MAP_ROTATE_TRANSFORM,
  labelCounterRotate,
  type HouseShape,
} from "@/data/siteMap";
import { ArrowRight, CalendarIcon } from "./Icons";

const STATUS_FILL: Record<HouseStatus, string> = {
  "dostępny": "#7c8b54",
  "rezerwacja": "#c98a4b",
  "sprzedany": "#9a9586",
};

const STATUS_FILL_HOVER: Record<HouseStatus, string> = {
  "dostępny": "#5e6c3f",
  "rezerwacja": "#a06d34",
  "sprzedany": "#7a766a",
};

const STATUS_DOT_BG: Record<HouseStatus, string> = {
  "dostępny": "bg-[#7c8b54]",
  "rezerwacja": "bg-[#c98a4b]",
  "sprzedany": "bg-[#9a9586]",
};

const FILTERS: { id: "all" | HouseStatus; label: string }[] = [
  { id: "all", label: "Wszystkie" },
  { id: "dostępny", label: "Dostępne" },
  { id: "rezerwacja", label: "Rezerwacja" },
  { id: "sprzedany", label: "Sprzedane" },
];

export default function SiteMap() {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [hoverId, setHoverId] = useState<string | null>(null);
  const [filter, setFilter] = useState<"all" | HouseStatus>("all");

  const visibleStatuses: HouseStatus[] = useMemo(
    () =>
      filter === "all"
        ? ["dostępny", "rezerwacja", "sprzedany"]
        : [filter],
    [filter]
  );

  const selected = useMemo(
    () => HOUSES.find((h) => h.id === selectedId) ?? null,
    [selectedId]
  );

  return (
    <section id="plan" className="section-pad">
      <div className="shell">
        <div className="text-center max-w-2xl mx-auto">
          <span className="eyebrow">Plan osiedla</span>
          <h2 className="mt-3 font-display text-4xl md:text-5xl text-[color:var(--color-ink)]">
            Wybierz swój dom na planie
          </h2>
          <p className="mt-4 text-[color:var(--color-ink-soft)] leading-relaxed">
            Kliknij dom na mapie, aby zobaczyć jego metraż, układ i aktualny
            status. Kolory pokazują dostępność.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => setFilter(f.id)}
                className={`px-3.5 py-1.5 rounded-full text-sm border transition ${
                  filter === f.id
                    ? "bg-[color:var(--color-forest)] text-[color:var(--color-cream-soft)] border-[color:var(--color-forest)]"
                    : "bg-transparent text-[color:var(--color-ink-soft)] border-[color:var(--color-line)] hover:border-[color:var(--color-forest)]"
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[color:var(--color-ink-soft)]">
            {(["dostępny", "rezerwacja", "sprzedany"] as HouseStatus[]).map(
              (s) => (
                <span key={s} className="inline-flex items-center gap-2">
                  <span
                    className={`inline-block w-3 h-3 rounded-sm ${STATUS_DOT_BG[s]}`}
                  />
                  {STATUS_LABELS[s]}
                </span>
              )
            )}
          </div>
        </div>

        <div className="mt-6 grid lg:grid-cols-[1.55fr_1fr] gap-6 lg:gap-8 items-start">
          <SiteMapSvg
            houses={HOUSES}
            visibleStatuses={visibleStatuses}
            selectedId={selectedId}
            hoverId={hoverId}
            onHover={setHoverId}
            onSelect={(id) =>
              setSelectedId((prev) => (prev === id ? null : id))
            }
          />

          <HouseDetailPanel
            house={selected}
            onClose={() => setSelectedId(null)}
          />
        </div>
      </div>
    </section>
  );
}

function HouseGeometry({
  shape,
  fill,
  stroke,
  strokeWidth,
}: {
  shape: HouseShape["shape"];
  fill: string;
  stroke: string;
  strokeWidth: number;
}) {
  if (shape.type === "polygon") {
    return (
      <polygon
        points={shape.points}
        fill={fill}
        stroke={stroke}
        strokeWidth={strokeWidth}
        strokeLinejoin="round"
      />
    );
  }
  return (
    <path
      d={shape.d}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinejoin="round"
    />
  );
}

function SiteMapSvg({
  houses,
  visibleStatuses,
  selectedId,
  hoverId,
  onHover,
  onSelect,
}: {
  houses: House[];
  visibleStatuses: HouseStatus[];
  selectedId: string | null;
  hoverId: string | null;
  onHover: (id: string | null) => void;
  onSelect: (id: string) => void;
}) {
  return (
    <div className="relative rounded-3xl overflow-hidden bg-[color:var(--color-cream-deep)] border border-[color:var(--color-line)]">
      <svg
        viewBox={`${SITE_MAP_ROTATED_VIEWBOX.x} ${SITE_MAP_ROTATED_VIEWBOX.y} ${SITE_MAP_ROTATED_VIEWBOX.width} ${SITE_MAP_ROTATED_VIEWBOX.height}`}
        role="img"
        aria-label="Interaktywny plan osiedla Leśne Sioło"
        className="w-full h-auto block"
        preserveAspectRatio="xMidYMid meet"
      >
        <defs>
          <pattern
            id="site-grass"
            width="42"
            height="42"
            patternUnits="userSpaceOnUse"
          >
            <rect width="42" height="42" fill="#e9e1c5" />
            <circle cx="10" cy="12" r="1.3" fill="#d2caa6" />
            <circle cx="28" cy="26" r="1.3" fill="#d2caa6" />
            <circle cx="18" cy="34" r="1.3" fill="#d2caa6" />
          </pattern>
          <clipPath id="site-clip">
            <path d={SITE_MAP_BOUNDARY_PATH} fillRule="evenodd" />
          </clipPath>
        </defs>

        {/* tło SVG — wypełnia cały (powiększony) viewBox, nie obraca się */}
        <rect
          x={SITE_MAP_ROTATED_VIEWBOX.x}
          y={SITE_MAP_ROTATED_VIEWBOX.y}
          width={SITE_MAP_ROTATED_VIEWBOX.width}
          height={SITE_MAP_ROTATED_VIEWBOX.height}
          fill="#f3eddb"
        />

        {/* cały plan obrócony o 45° zgodnie z ruchem wskazówek zegara */}
        <g transform={SITE_MAP_ROTATE_TRANSFORM}>
        {/* wnętrze działki z teksturą trawy */}
        <g clipPath="url(#site-clip)">
          <rect
            x="0"
            y="0"
            width={SITE_MAP_VIEWBOX.width}
            height={SITE_MAP_VIEWBOX.height}
            fill="url(#site-grass)"
          />
        </g>

        {/* kontur działki — dokładnie z mapka.svg */}
        <path
          d={SITE_MAP_BOUNDARY_PATH}
          fillRule="evenodd"
          fill="none"
          stroke="#3c4533"
          strokeWidth="3"
          strokeLinejoin="round"
        />

        {/* 10 domów */}
        {HOUSE_SHAPES.map((shape) => {
          const house = houses.find((h) => h.id === shape.houseId);
          if (!house) return null;

          const isVisible = visibleStatuses.includes(house.status);
          const isSelected = selectedId === house.id;
          const isHover = hoverId === house.id;
          const fill =
            isHover || isSelected
              ? STATUS_FILL_HOVER[house.status]
              : STATUS_FILL[house.status];

          return (
            <g
              key={house.id}
              style={{
                opacity: isVisible ? 1 : 0.22,
                cursor: isVisible ? "pointer" : "default",
                transition: "opacity .25s ease",
              }}
              onMouseEnter={() => isVisible && onHover(house.id)}
              onMouseLeave={() => onHover(null)}
              onClick={() => isVisible && onSelect(house.id)}
              role="button"
              tabIndex={isVisible ? 0 : -1}
              aria-label={`${house.tree} (${house.name}) — ${STATUS_LABELS[house.status]}, ${house.area} m²`}
              onKeyDown={(e) => {
                if (!isVisible) return;
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  onSelect(house.id);
                }
              }}
            >
              {/* selection ring */}
              {isSelected && (
                <rect
                  x={shape.bbox.x - 18}
                  y={shape.bbox.y - 18}
                  width={shape.bbox.width + 36}
                  height={shape.bbox.height + 36}
                  rx="8"
                  fill="none"
                  stroke="#3c4533"
                  strokeWidth="3"
                  strokeDasharray="8 6"
                />
              )}

              <HouseGeometry
                shape={shape.shape}
                fill={fill}
                stroke="#2c2e22"
                strokeWidth={2}
              />

              {(isHover || isSelected) && (
                <g
                  transform={labelCounterRotate(
                    shape.center.x,
                    shape.bbox.y - 32
                  )}
                >
                  <rect
                    x={shape.center.x - 38}
                    y={shape.bbox.y - 46}
                    width="76"
                    height="28"
                    rx="14"
                    fill="#3c4533"
                  />
                  <text
                    x={shape.center.x}
                    y={shape.bbox.y - 26}
                    textAnchor="middle"
                    fontFamily="ui-sans-serif, system-ui, sans-serif"
                    fontSize="15"
                    fontWeight="600"
                    fill="#f6efe0"
                  >
                    {house.name.replace("Dom ", "")}
                  </text>
                </g>
              )}
            </g>
          );
        })}
        </g>
      </svg>
    </div>
  );
}

function HouseDetailPanel({
  house,
  onClose,
}: {
  house: House | null;
  onClose: () => void;
}) {
  if (!house) {
    return (
      <aside className="card px-6 py-8 md:px-7 md:py-10 h-full">
        <span className="eyebrow">Wskazówka</span>
        <h3 className="mt-3 font-display text-2xl md:text-3xl text-[color:var(--color-ink)]">
          Wybierz dom na mapie
        </h3>
        <p className="mt-3 text-sm md:text-[0.95rem] text-[color:var(--color-ink-soft)] leading-relaxed">
          Kliknij dowolny domek, żeby zobaczyć powierzchnię, metraż działki,
          liczbę pokoi oraz aktualny status. Domy oznaczone na zielono są
          dostępne od zaraz, pomarańczowe są zarezerwowane, a szare zostały
          już sprzedane.
        </p>
        <div className="mt-6 grid grid-cols-3 gap-3 text-xs">
          {(["dostępny", "rezerwacja", "sprzedany"] as HouseStatus[]).map(
            (s) => (
              <div
                key={s}
                className="rounded-lg bg-[color:var(--color-cream-soft)] border border-[color:var(--color-line)] px-3 py-2 flex flex-col items-start gap-1"
              >
                <span
                  className={`inline-block w-2.5 h-2.5 rounded-sm ${STATUS_DOT_BG[s]}`}
                />
                <span className="text-[color:var(--color-ink)] font-medium">
                  {STATUS_LABELS[s]}
                </span>
                <span className="text-[color:var(--color-muted)]">
                  {HOUSES.filter((h) => h.status === s).length} z {HOUSES.length}
                </span>
              </div>
            )
          )}
        </div>
      </aside>
    );
  }

  const shape = SHAPE_BY_HOUSE_ID.get(house.id);
  void shape;

  return (
    <aside className="card px-6 py-7 md:px-7 md:py-8 h-full">
      <div className="flex items-start justify-between gap-3">
        <div>
          <span className="eyebrow">
            <span
              className={`inline-block w-2 h-2 rounded-full mr-2 align-middle ${STATUS_DOT_BG[house.status]}`}
            />
            {STATUS_LABELS[house.status]}
          </span>
          <h3 className="mt-2 font-display text-3xl text-[color:var(--color-ink)]">
            {house.tree}
          </h3>
          <p className="mt-1 font-display text-sm text-[color:var(--color-moss)] italic">
            ({house.name})
          </p>
        </div>
        <button
          type="button"
          aria-label="Zamknij szczegóły"
          onClick={onClose}
          className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-[color:var(--color-line)] text-[color:var(--color-ink-soft)] hover:text-[color:var(--color-forest)]"
        >
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
            <path
              d="M6 6l12 12M18 6 6 18"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </button>
      </div>

      <p className="mt-3 text-sm md:text-[0.95rem] text-[color:var(--color-ink-soft)] leading-relaxed">
        {house.shortDescription}
      </p>

      <dl className="mt-5 grid grid-cols-2 gap-3">
        {[
          { label: "Powierzchnia", value: `${house.area} m²` },
          { label: "Działka osiedl.", value: `${ESTATE_PLOT_AREA} m²` },
          { label: "Pokoje", value: String(house.rooms) },
          {
            label: "Kondygnacje",
            value: house.floors === 1 ? "parter" : String(house.floors),
          },
        ].map((s) => (
          <div
            key={s.label}
            className="rounded-lg bg-[color:var(--color-cream-soft)] border border-[color:var(--color-line)] px-3.5 py-2.5"
          >
            <dt className="text-[0.62rem] uppercase tracking-[0.18em] text-[color:var(--color-muted)]">
              {s.label}
            </dt>
            <dd className="mt-1 font-display text-2xl text-[color:var(--color-ink)] leading-tight whitespace-nowrap">
              {s.value}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-3 text-xs text-[color:var(--color-muted)] leading-relaxed">
        Udział we współwłasności działki osiedlowej {ESTATE_PLOT_AREA} m² (teren
        do podziału między właścicieli).
      </p>

      <div className="mt-6 flex flex-wrap gap-2.5">
        <Link href={`/domy/${house.id}`} className="btn-primary">
          <span>Zobacz szczegóły</span>
          <ArrowRight />
        </Link>
        {house.status !== "sprzedany" && (
          <Link href="/#kontakt" className="btn-secondary">
            <span>Umów prezentację</span>
            <CalendarIcon />
          </Link>
        )}
      </div>
    </aside>
  );
}
