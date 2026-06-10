type Variant = "a" | "b" | "c" | "d";

// Wariant „d" rezerwujemy dla domów parterowych (jedna kondygnacja, płaska
// bryła z większymi oknami). Pozostałe domy dwukondygnacyjne dostają jeden
// z trzech wariantów kolorystycznych (a/b/c) cyklicznie wg pierwszej cyfry
// ID, żeby kolejne karty na liście miały zróżnicowane palety.
function pickVariant(id: string, floors?: number): Variant {
  if (floors === 1) return "d";
  const digit = parseInt(id[0] ?? "1", 10);
  const cycle: Variant[] = ["a", "b", "c"];
  return cycle[(digit - 1) % cycle.length] ?? "a";
}

const palette: Record<Variant, { roof: [string, string]; wall: [string, string]; accent: string }> = {
  a: {
    roof: ["#c87a4a", "#a05b34"],
    wall: ["#fbf6ea", "#ece2c9"],
    accent: "#9c7e4c",
  },
  b: {
    roof: ["#b96d3d", "#8d4b27"],
    wall: ["#f5ecd5", "#dcd0b0"],
    accent: "#7d6940",
  },
  c: {
    roof: ["#d18454", "#a05b34"],
    wall: ["#fbf3df", "#e7d9b6"],
    accent: "#8a7144",
  },
  d: {
    roof: ["#a3623a", "#724227"],
    wall: ["#efe5c8", "#d4c69d"],
    accent: "#6c5733",
  },
};

export default function HouseIllustration({
  id,
  floors,
  className,
}: {
  id: string;
  floors?: number;
  className?: string;
}) {
  const v = pickVariant(id, floors);
  const c = palette[v];
  const uid = `house-${id}`;
  return (
    <svg
      viewBox="0 0 600 360"
      role="img"
      aria-label={`Wizualizacja ${id.toUpperCase()}`}
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f6efe0" />
          <stop offset="100%" stopColor="#e6dec1" />
        </linearGradient>
        <linearGradient id={`${uid}-roof`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={c.roof[0]} />
          <stop offset="100%" stopColor={c.roof[1]} />
        </linearGradient>
        <linearGradient id={`${uid}-wall`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={c.wall[0]} />
          <stop offset="100%" stopColor={c.wall[1]} />
        </linearGradient>
      </defs>
      <rect width="600" height="360" fill={`url(#${uid}-sky)`} />

      {/* ground */}
      <path d="M0 250 L600 250 L600 360 L0 360 Z" fill="#cfca96" />
      <path d="M0 260 C 160 250, 320 275, 500 258 L 600 270 L600 360 L0 360 Z" fill="#b9b97a" opacity="0.6" />

      {/* trees background */}
      {v !== "d" && (
        <>
          <ellipse cx="80" cy="225" rx="40" ry="50" fill="#7a8a55" opacity="0.85" />
          <ellipse cx="540" cy="220" rx="48" ry="58" fill="#6e7d4a" opacity="0.85" />
          <ellipse cx="500" cy="240" rx="32" ry="40" fill="#8a9c5d" opacity="0.7" />
        </>
      )}

      {/* main house */}
      <g transform="translate(180 100)">
        {v === "d" ? (
          <>
            {/* one storey */}
            <polygon points="0,55 120,5 240,55" fill={`url(#${uid}-roof)`} />
            <rect x="14" y="55" width="212" height="100" fill={`url(#${uid}-wall)`} />
            <rect x="32" y="78" width="26" height="32" fill="#c8b889" />
            <rect x="74" y="78" width="26" height="32" fill="#c8b889" />
            <rect x="116" y="78" width="26" height="32" fill="#c8b889" />
            <rect x="158" y="78" width="26" height="32" fill="#c8b889" />
            <rect x="200" y="78" width="20" height="32" fill="#c8b889" />
            <rect x="106" y="115" width="38" height="40" fill={c.accent} />
          </>
        ) : (
          <>
            <polygon points="0,75 120,0 240,75" fill={`url(#${uid}-roof)`} />
            <rect x="18" y="75" width="204" height="110" fill={`url(#${uid}-wall)`} />
            <rect x="36" y="95" width="28" height="36" fill="#c8b889" />
            <rect x="76" y="95" width="28" height="36" fill="#c8b889" />
            <rect x="138" y="95" width="28" height="36" fill="#c8b889" />
            <rect x="178" y="95" width="22" height="36" fill="#c8b889" />
            <rect x="108" y="135" width="28" height="50" fill={c.accent} />
          </>
        )}
      </g>

      {/* foreground bushes */}
      <ellipse cx="120" cy="290" rx="48" ry="22" fill="#92a160" opacity="0.85" />
      <ellipse cx="480" cy="295" rx="60" ry="24" fill="#86965a" opacity="0.85" />
      <ellipse cx="300" cy="305" rx="120" ry="18" fill="#aab774" opacity="0.55" />
    </svg>
  );
}
