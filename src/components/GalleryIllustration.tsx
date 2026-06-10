type Variant = "terrace" | "forest" | "house" | "field";

const variants: Record<
  Variant,
  { sky: [string, string]; ground: string; label: string }
> = {
  terrace: {
    sky: ["#f4ecd7", "#dccc9c"],
    ground: "#9aa973",
    label: "Taras z meblami ogrodowymi",
  },
  forest: {
    sky: ["#dde3c0", "#7e8f59"],
    ground: "#5e6e3e",
    label: "Droga przez las",
  },
  house: {
    sky: ["#efe6c8", "#cbc18f"],
    ground: "#a6b078",
    label: "Dom wśród zieleni",
  },
  field: {
    sky: ["#f4ecd7", "#d8d2a2"],
    ground: "#c2c47a",
    label: "Łąka w słońcu",
  },
};

export default function GalleryIllustration({
  variant,
  className,
}: {
  variant: Variant;
  className?: string;
}) {
  const v = variants[variant];
  const uid = `gal-${variant}`;
  return (
    <svg
      viewBox="0 0 400 280"
      role="img"
      aria-label={v.label}
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={v.sky[0]} />
          <stop offset="100%" stopColor={v.sky[1]} />
        </linearGradient>
      </defs>
      <rect width="400" height="280" fill={`url(#${uid}-sky)`} />
      <path
        d="M0 190 C 100 175, 200 200, 300 185 S 400 195, 400 195 L 400 280 L 0 280 Z"
        fill={v.ground}
      />

      {variant === "terrace" && (
        <g>
          {/* terrace boards */}
          <rect x="0" y="195" width="400" height="85" fill="#bf996b" />
          {[200, 215, 230, 245, 260].map((y) => (
            <line key={y} x1="0" y1={y} x2="400" y2={y} stroke="#9b7748" strokeWidth="1" opacity="0.5" />
          ))}
          {/* sofa */}
          <rect x="80" y="150" width="160" height="50" rx="6" fill="#cfb985" />
          <rect x="80" y="135" width="160" height="22" rx="6" fill="#b89c66" />
          <rect x="80" y="190" width="160" height="14" rx="3" fill="#7b6440" />
          {/* pillow */}
          <rect x="100" y="142" width="40" height="22" rx="4" fill="#e6d8a5" />
          <rect x="180" y="142" width="40" height="22" rx="4" fill="#9aa56a" />
          {/* plant */}
          <rect x="280" y="160" width="32" height="44" fill="#7b6440" />
          <ellipse cx="296" cy="150" rx="34" ry="36" fill="#5d6e3a" />
          <ellipse cx="286" cy="142" rx="20" ry="22" fill="#7a8e4f" />
        </g>
      )}

      {variant === "forest" && (
        <g>
          {/* trunks */}
          {[40, 95, 150, 230, 290, 350].map((x, i) => (
            <g key={i}>
              <rect x={x} y="60" width="6" height="160" fill="#6b5535" opacity="0.85" />
              <ellipse cx={x + 3} cy="60" rx="28" ry="40" fill="#5d6b3f" opacity="0.85" />
            </g>
          ))}
          {/* path */}
          <path d="M180 280 C 200 230, 210 200, 220 170 S 230 130, 230 90" stroke="#cdb787" strokeWidth="30" fill="none" strokeLinecap="round" opacity="0.85" />
          <path d="M180 280 C 200 230, 210 200, 220 170 S 230 130, 230 90" stroke="#e1cd9a" strokeWidth="18" fill="none" strokeLinecap="round" />
        </g>
      )}

      {variant === "house" && (
        <g>
          <ellipse cx="60" cy="170" rx="50" ry="64" fill="#5d6e3f" />
          <ellipse cx="340" cy="170" rx="48" ry="60" fill="#6a7a4a" />
          <g transform="translate(140 130)">
            <polygon points="0,40 60,0 120,40" fill="#b86a3d" />
            <rect x="8" y="40" width="104" height="60" fill="#f4ecd2" />
            <rect x="22" y="55" width="20" height="22" fill="#c8b889" />
            <rect x="78" y="55" width="20" height="22" fill="#c8b889" />
            <rect x="52" y="70" width="16" height="30" fill="#8a7144" />
          </g>
        </g>
      )}

      {variant === "field" && (
        <g>
          {/* girl silhouette */}
          <g transform="translate(190 120)">
            <ellipse cx="0" cy="80" rx="40" ry="14" fill="#7d8b55" opacity="0.4" />
            <path d="M-10 80 L-10 30 L10 30 L10 80 Z" fill="#e0c891" />
            <circle cx="0" cy="20" r="10" fill="#dab07a" />
            <path d="M-12 22 q12 -20 24 0 z" fill="#7d6442" />
          </g>
          {/* flowers */}
          {[
            [60, 220],
            [110, 235],
            [330, 215],
            [360, 240],
            [40, 250],
          ].map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="3" fill="#f4e2b0" />
              <line x1={x} y1={y} x2={x} y2={y + 10} stroke="#7d8b55" strokeWidth="1.5" />
            </g>
          ))}
        </g>
      )}
    </svg>
  );
}
