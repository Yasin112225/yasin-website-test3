export type VisualKind = 'industry' | 'investment' | 'software' | 'business'

/**
 * Abstract, custom-drawn illustrations for the four business areas.
 * Kept as inline SVG so they stay crisp, themeable and dependency-free.
 */
export function EcosystemVisual({ kind }: { kind: VisualKind }) {
  const id = `eco-${kind}`

  return (
    <svg
      viewBox="0 0 400 220"
      preserveAspectRatio="xMidYMid slice"
      className="eco-visual"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`${id}-line`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#397BFF" stopOpacity="0.1" />
          <stop offset="60%" stopColor="#6E9BFF" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#DCE6FF" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id={`${id}-fill`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#5B8DFF" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#5B8DFF" stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`${id}-glow`}>
          <stop offset="0%" stopColor="#5C8CFF" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#5C8CFF" stopOpacity="0" />
        </radialGradient>
        <pattern id={`${id}-grid`} width="28" height="28" patternUnits="userSpaceOnUse">
          <path d="M28 0H0V28" fill="none" stroke="#7E9BD0" strokeOpacity="0.09" strokeWidth="1" />
        </pattern>
      </defs>

      <rect width="400" height="220" fill={`url(#${id}-grid)`} />
      <ellipse cx="200" cy="140" rx="180" ry="90" fill={`url(#${id}-glow)`} />

      {kind === 'industry' && (
        <g fill="none">
          <circle cx="200" cy="110" r="74" stroke="#8AA9E6" strokeOpacity="0.12" />
          <circle cx="200" cy="110" r="58" stroke="#8AA9E6" strokeOpacity="0.18" strokeDasharray="1 7" />
          <circle cx="200" cy="110" r="40" stroke={`url(#${id}-line)`} strokeWidth="1.3" />
          <circle cx="200" cy="110" r="24" stroke="#A9C2FF" strokeOpacity="0.4" />
          <circle cx="200" cy="110" r="13" fill="#4D82F5" fillOpacity="0.16" stroke="#A9C2FF" strokeOpacity="0.65" />
          <path d="M200 36v22M200 162v22M126 110h22M252 110h22" stroke="#A9C2FF" strokeOpacity="0.5" />
          <path d="M200 96a14 14 0 0 1 14 14" stroke="#E6EEFF" strokeOpacity="0.9" strokeWidth="1.6" />
          <path d="M148 168 320 60" stroke={`url(#${id}-line)`} strokeWidth="1" strokeOpacity="0.5" />
          <path d="M96 78h30M96 86h18M274 148h32M286 156h20" stroke="#8AA9E6" strokeOpacity="0.35" />
        </g>
      )}

      {kind === 'investment' && (
        <g>
          {[0, 1, 2, 3, 4, 5].map((i) => {
            const height = 26 + i * 17
            return (
              <rect
                key={i}
                x={104 + i * 33}
                y={180 - height}
                width="17"
                height={height}
                rx="3"
                fill={`url(#${id}-fill)`}
                stroke="#8AA9E6"
                strokeOpacity={0.18 + i * 0.07}
              />
            )
          })}
          <path
            d="M104 156 137 138 170 122 203 100 236 86 269 58 302 42"
            fill="none"
            stroke={`url(#${id}-line)`}
            strokeWidth="1.6"
          />
          {[
            [104, 156],
            [170, 122],
            [236, 86],
            [302, 42],
          ].map(([cx, cy]) => (
            <circle key={`${cx}`} cx={cx} cy={cy} r="2.6" fill="#DCE6FF" />
          ))}
          <path d="M104 188h230" stroke="#8AA9E6" strokeOpacity="0.2" strokeDasharray="1 6" />
          <path d="M330 76v74" stroke="#8AA9E6" strokeOpacity="0.14" />
        </g>
      )}

      {kind === 'software' && (
        <g>
          <g opacity="0.5">
            <rect x="118" y="42" width="150" height="98" rx="9" fill="#0D1730" stroke="#8AA9E6" strokeOpacity="0.22" />
          </g>
          <g>
            <rect x="132" y="56" width="164" height="108" rx="10" fill="#0E1A35" fillOpacity="0.92" stroke="#9DB8EE" strokeOpacity="0.28" />
            <path d="M132 78h164" stroke="#9DB8EE" strokeOpacity="0.22" />
            <circle cx="144" cy="67" r="2.2" fill="#9DB8EE" fillOpacity="0.6" />
            <circle cx="152" cy="67" r="2.2" fill="#9DB8EE" fillOpacity="0.35" />
            <path
              d="M148 94h64M148 106h96M148 118h46M148 130h76M148 142h58"
              stroke="#8FB0FF"
              strokeOpacity="0.45"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <rect x="236" y="90" width="44" height="44" rx="8" fill="#397BFF" fillOpacity="0.12" stroke="#A9C2FF" strokeOpacity="0.45" />
            <path d="M246 112h24M258 100v24" stroke="#DCE6FF" strokeOpacity="0.7" />
          </g>
          <g fill="none" stroke={`url(#${id}-line)`} strokeWidth="1">
            <path d="M312 112h36M312 112l-14-22M312 112l-10 28" strokeOpacity="0.5" />
          </g>
          <circle cx="350" cy="112" r="3" fill="#DCE6FF" />
          <circle cx="298" cy="88" r="2.6" fill="#9DB8EE" />
        </g>
      )}

      {kind === 'business' && (
        <g fill="none">
          <ellipse cx="200" cy="112" rx="118" ry="66" stroke="#8AA9E6" strokeOpacity="0.14" strokeDasharray="1 8" />
          <g stroke={`url(#${id}-line)`} strokeWidth="1">
            <path d="M200 112 118 64M200 112 292 62M200 112 302 148M200 112 118 158M200 112 200 40" />
          </g>
          <circle cx="200" cy="112" r="26" fill="#4D82F5" fillOpacity="0.14" stroke="#C6D5FF" strokeOpacity="0.55" />
          <circle cx="200" cy="112" r="40" stroke="#8AA9E6" strokeOpacity="0.22" />
          <g fill="#0E1A35" stroke="#A9C2FF" strokeOpacity="0.5">
            <rect x="108" y="54" width="20" height="20" rx="6" />
            <rect x="282" y="52" width="20" height="20" rx="6" />
            <rect x="292" y="138" width="20" height="20" rx="6" />
            <rect x="108" y="148" width="20" height="20" rx="6" />
            <rect x="190" y="30" width="20" height="20" rx="6" />
          </g>
          <circle cx="118" cy="64" r="2.4" fill="#DCE6FF" />
          <circle cx="292" cy="62" r="2.4" fill="#DCE6FF" />
          <circle cx="302" cy="148" r="2.4" fill="#DCE6FF" />
        </g>
      )}

      <rect width="400" height="220" fill="#070B18" opacity="0.12" />
    </svg>
  )
}

/** Wide abstract artwork used behind project cards. */
export function ProjectVisual({ index }: { index: number }) {
  const rotation = -18 + index * 12
  return (
    <svg
      viewBox="0 0 600 360"
      preserveAspectRatio="xMidYMid slice"
      className="project-visual"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <linearGradient id={`pv-${index}`} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0%" stopColor="#397BFF" stopOpacity="0" />
          <stop offset="60%" stopColor="#6E9BFF" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#E1EAFF" stopOpacity="0.9" />
        </linearGradient>
        <radialGradient id={`pvg-${index}`}>
          <stop offset="0%" stopColor="#5C8CFF" stopOpacity="0.34" />
          <stop offset="70%" stopColor="#12224A" stopOpacity="0.14" />
          <stop offset="100%" stopColor="#070B18" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={300 + index * 26} cy={210} rx="290" ry="170" fill={`url(#pvg-${index})`} />
      <g transform={`rotate(${rotation} 300 220)`} fill="none" stroke={`url(#pv-${index})`}>
        {[0, 1, 2, 3, 4].map((i) => (
          <ellipse
            key={i}
            cx="300"
            cy="230"
            rx={150 + i * 42}
            ry={92 + i * 30}
            strokeWidth={1.2 - i * 0.12}
            opacity={0.62 - i * 0.1}
          />
        ))}
      </g>
      <g stroke="#8AA9E6" strokeOpacity="0.14">
        <path d="M0 300h600M0 320h600M0 280h600" />
      </g>
      <circle cx="470" cy="96" r="3" fill="#DCE6FF" opacity="0.85" />
      <circle cx="132" cy="140" r="2" fill="#DCE6FF" opacity="0.45" />
    </svg>
  )
}
