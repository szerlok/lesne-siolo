"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  HOUSES,
  STATUS_LABELS,
  type HouseStatus,
} from "@/data/houses";
import {
  HOUSE_SHAPES,
  SITE_MAP_BOUNDARY_PATH,
  SITE_MAP_VIEWBOX,
  SITE_MAP_ROTATED_VIEWBOX,
  SITE_MAP_ROTATE_TRANSFORM,
  labelCounterRotate,
  type HouseShape,
} from "@/data/siteMap";

// Kompaktowa mapka stosowana na podstronie pojedynczego domu.
// W odróżnieniu od pełnego `SiteMap`:
// - brak filtrów statusu, brak panelu szczegółów
// - bieżący dom (`activeId`) ma wyraźną obramówkę + pin „Ten dom"
// - klik w inny domek przenosi pod `/domy/<id>` (client-side nav)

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

export default function SiteMapMini({ activeId }: { activeId: string }) {
  const router = useRouter();
  const [hoverId, setHoverId] = useState<string | null>(null);

  return (
    <div>
      <div className="relative rounded-3xl overflow-hidden bg-[color:var(--color-cream-deep)] border border-[color:var(--color-line)]">
        <svg
          viewBox={`${SITE_MAP_ROTATED_VIEWBOX.x} ${SITE_MAP_ROTATED_VIEWBOX.y} ${SITE_MAP_ROTATED_VIEWBOX.width} ${SITE_MAP_ROTATED_VIEWBOX.height}`}
          role="img"
          aria-label="Plan osiedla Leśne Sioło z zaznaczonym bieżącym domem"
          className="w-full h-auto block"
          preserveAspectRatio="xMidYMid meet"
        >
          <defs>
            <pattern
              id="mini-site-grass"
              width="42"
              height="42"
              patternUnits="userSpaceOnUse"
            >
              <rect width="42" height="42" fill="#e9e1c5" />
              <circle cx="10" cy="12" r="1.3" fill="#d2caa6" />
              <circle cx="28" cy="26" r="1.3" fill="#d2caa6" />
              <circle cx="18" cy="34" r="1.3" fill="#d2caa6" />
            </pattern>
            <clipPath id="mini-site-clip">
              <path d={SITE_MAP_BOUNDARY_PATH} fillRule="evenodd" />
            </clipPath>
          </defs>

          <rect
            x={SITE_MAP_ROTATED_VIEWBOX.x}
            y={SITE_MAP_ROTATED_VIEWBOX.y}
            width={SITE_MAP_ROTATED_VIEWBOX.width}
            height={SITE_MAP_ROTATED_VIEWBOX.height}
            fill="#f3eddb"
          />

          <g transform={SITE_MAP_ROTATE_TRANSFORM}>
          <g clipPath="url(#mini-site-clip)">
            <rect
              x="0"
              y="0"
              width={SITE_MAP_VIEWBOX.width}
              height={SITE_MAP_VIEWBOX.height}
              fill="url(#mini-site-grass)"
            />
          </g>

          <path
            d={SITE_MAP_BOUNDARY_PATH}
            fillRule="evenodd"
            fill="none"
            stroke="#3c4533"
            strokeWidth="3"
            strokeLinejoin="round"
          />

          {HOUSE_SHAPES.map((shape) => {
            const house = HOUSES.find((h) => h.id === shape.houseId);
            if (!house) return null;

            const isActive = house.id === activeId;
            const isHover = hoverId === house.id;
            const fill = isActive
              ? "#3c4533"
              : isHover
                ? STATUS_FILL_HOVER[house.status]
                : STATUS_FILL[house.status];

            return (
              <g
                key={house.id}
                style={{ cursor: isActive ? "default" : "pointer" }}
                onMouseEnter={() => !isActive && setHoverId(house.id)}
                onMouseLeave={() => setHoverId(null)}
                onClick={() => !isActive && router.push(`/domy/${house.id}`)}
                role={isActive ? undefined : "link"}
                tabIndex={isActive ? -1 : 0}
                aria-label={
                  isActive
                    ? `Bieżący dom: ${house.tree} (${house.name})`
                    : `Przejdź do ${house.tree} (${house.name})`
                }
                onKeyDown={(e) => {
                  if (isActive) return;
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    router.push(`/domy/${house.id}`);
                  }
                }}
              >
                {isActive && (
                  <rect
                    x={shape.bbox.x - 22}
                    y={shape.bbox.y - 22}
                    width={shape.bbox.width + 44}
                    height={shape.bbox.height + 44}
                    rx="10"
                    fill="none"
                    stroke="#3c4533"
                    strokeWidth="4"
                    strokeDasharray="10 6"
                  />
                )}

                <HouseGeometry
                  shape={shape.shape}
                  fill={fill}
                  stroke="#2c2e22"
                  strokeWidth={2}
                />

                {isActive && (
                  <g
                    transform={labelCounterRotate(
                      shape.center.x,
                      shape.bbox.y - 40
                    )}
                  >
                    <rect
                      x={shape.center.x - 50}
                      y={shape.bbox.y - 56}
                      width="100"
                      height="32"
                      rx="16"
                      fill="#3c4533"
                    />
                    <text
                      x={shape.center.x}
                      y={shape.bbox.y - 34}
                      textAnchor="middle"
                      fontFamily="ui-sans-serif, system-ui, sans-serif"
                      fontSize="16"
                      fontWeight="600"
                      fill="#f6efe0"
                    >
                      Ten dom
                    </text>
                  </g>
                )}

                {!isActive && isHover && (
                  <g
                    transform={labelCounterRotate(
                      shape.center.x,
                      shape.bbox.y - 32
                    )}
                  >
                    <rect
                      x={shape.center.x - 48}
                      y={shape.bbox.y - 46}
                      width="96"
                      height="28"
                      rx="14"
                      fill="#3c4533"
                    />
                    <text
                      x={shape.center.x}
                      y={shape.bbox.y - 26}
                      textAnchor="middle"
                      fontFamily="ui-sans-serif, system-ui, sans-serif"
                      fontSize="14"
                      fontWeight="600"
                      fill="#f6efe0"
                    >
                      {house.tree} ({house.name.replace("Dom ", "")})
                    </text>
                  </g>
                )}
              </g>
            );
          })}
          </g>
        </svg>
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-4 text-xs text-[color:var(--color-ink-soft)]">
        <span className="inline-flex items-center gap-2">
          <span className="inline-block w-3 h-3 rounded-sm bg-[color:var(--color-forest)]" />
          Ten dom
        </span>
        {(["dostępny", "rezerwacja", "sprzedany"] as HouseStatus[]).map((s) => (
          <span key={s} className="inline-flex items-center gap-2">
            <span
              className={`inline-block w-3 h-3 rounded-sm ${STATUS_DOT_BG[s]}`}
            />
            {STATUS_LABELS[s]}
          </span>
        ))}
        <span className="ml-auto text-[color:var(--color-muted)]">
          Kliknij dom na mapie, aby go zobaczyć
        </span>
      </div>
    </div>
  );
}
