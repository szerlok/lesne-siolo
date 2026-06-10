export default function HeroIllustration({
  className,
}: {
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 800 600"
      role="img"
      aria-label="Akwarelowa ilustracja osiedla Leśne Sioło"
      className={className}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f6efe0" />
          <stop offset="55%" stopColor="#efe6cf" />
          <stop offset="100%" stopColor="#d9d5b7" />
        </linearGradient>
        <linearGradient id="hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a3a973" />
          <stop offset="100%" stopColor="#6c7548" />
        </linearGradient>
        <linearGradient id="roof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c87a4a" />
          <stop offset="100%" stopColor="#a05b34" />
        </linearGradient>
        <linearGradient id="wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fbf6ea" />
          <stop offset="100%" stopColor="#ece2c9" />
        </linearGradient>
        <radialGradient id="haze" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.45" />
          <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="800" height="600" fill="url(#sky)" />
      <rect width="800" height="600" fill="url(#haze)" />

      {/* distant forest line */}
      <path
        d="M0 320 C 120 280, 220 310, 340 290 S 560 320, 800 285 L 800 360 L 0 360 Z"
        fill="#9aa377"
        opacity="0.55"
      />
      <path
        d="M0 360 C 160 330, 280 360, 420 340 S 660 370, 800 340 L 800 410 L 0 410 Z"
        fill="url(#hill)"
        opacity="0.85"
      />

      {/* meadow */}
      <path d="M0 400 L800 400 L800 600 L0 600 Z" fill="#d9d2a8" />
      <path
        d="M0 410 C 200 400, 360 425, 580 410 S 800 420, 800 420 L800 600 L0 600 Z"
        fill="#c5c388"
        opacity="0.55"
      />

      {/* path */}
      <path
        d="M380 600 C 410 540, 430 500, 470 470 S 540 430, 560 410"
        stroke="#bfa97a"
        strokeWidth="34"
        strokeLinecap="round"
        fill="none"
        opacity="0.55"
      />
      <path
        d="M380 600 C 410 540, 430 500, 470 470 S 540 430, 560 410"
        stroke="#e6d6a8"
        strokeWidth="22"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />

      {/* trees back row */}
      {[
        [60, 330],
        [110, 320],
        [160, 335],
        [220, 318],
        [275, 330],
        [600, 320],
        [660, 332],
        [720, 318],
        [760, 330],
      ].map(([x, y], i) => (
        <g key={`tb-${i}`} opacity="0.85">
          <ellipse cx={x} cy={y} rx="28" ry="36" fill="#6a7a4a" />
          <ellipse cx={x - 6} cy={y - 8} rx="20" ry="22" fill="#86945e" />
        </g>
      ))}

      {/* houses cluster */}
      {/* House 1 */}
      <g transform="translate(310 330)">
        <polygon points="0,40 60,0 120,40" fill="url(#roof)" />
        <rect x="10" y="40" width="100" height="55" fill="url(#wall)" />
        <rect x="22" y="55" width="18" height="20" fill="#c8b889" />
        <rect x="78" y="55" width="18" height="20" fill="#c8b889" />
        <rect x="52" y="68" width="16" height="27" fill="#9c7e4c" />
      </g>
      {/* House 2 - bigger center */}
      <g transform="translate(400 305)">
        <polygon points="0,55 85,0 170,55" fill="url(#roof)" />
        <rect x="14" y="55" width="142" height="80" fill="url(#wall)" />
        <rect x="28" y="72" width="22" height="26" fill="#c8b889" />
        <rect x="62" y="72" width="22" height="26" fill="#c8b889" />
        <rect x="98" y="72" width="22" height="26" fill="#c8b889" />
        <rect x="132" y="72" width="14" height="20" fill="#c8b889" />
        <rect x="78" y="102" width="24" height="33" fill="#9c7e4c" />
      </g>
      {/* House 3 */}
      <g transform="translate(570 340)">
        <polygon points="0,38 55,0 110,38" fill="url(#roof)" />
        <rect x="8" y="38" width="94" height="48" fill="url(#wall)" />
        <rect x="20" y="50" width="16" height="20" fill="#c8b889" />
        <rect x="72" y="50" width="16" height="20" fill="#c8b889" />
        <rect x="48" y="62" width="14" height="24" fill="#9c7e4c" />
      </g>
      {/* House 4 small */}
      <g transform="translate(240 365)">
        <polygon points="0,30 38,0 76,30" fill="url(#roof)" />
        <rect x="6" y="30" width="64" height="36" fill="url(#wall)" />
        <rect x="16" y="40" width="12" height="15" fill="#c8b889" />
        <rect x="46" y="40" width="12" height="15" fill="#c8b889" />
        <rect x="32" y="48" width="12" height="18" fill="#9c7e4c" />
      </g>

      {/* foreground trees */}
      {[
        [80, 470, 38],
        [140, 490, 32],
        [700, 470, 42],
        [760, 495, 30],
      ].map(([x, y, r], i) => (
        <g key={`tf-${i}`}>
          <ellipse cx={x} cy={y} rx={r} ry={r * 1.15} fill="#5d6b3f" />
          <ellipse
            cx={x - 8}
            cy={y - 10}
            rx={r * 0.7}
            ry={r * 0.75}
            fill="#7c8b54"
          />
        </g>
      ))}

      {/* bushes */}
      {[
        [340, 470, 14],
        [380, 478, 18],
        [430, 475, 16],
        [510, 482, 20],
        [560, 478, 14],
      ].map(([x, y, r], i) => (
        <ellipse
          key={`bs-${i}`}
          cx={x}
          cy={y}
          rx={r * 1.6}
          ry={r}
          fill="#8d9858"
          opacity="0.85"
        />
      ))}
    </svg>
  );
}
