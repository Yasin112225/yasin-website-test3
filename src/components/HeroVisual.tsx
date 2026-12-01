const WING_BAND =
  'M -180 30 C 170 130, 430 300, 575 560 C 660 720, 710 880, 735 1050 L 615 1065 C 590 900, 545 745, 460 600 C 330 385, 120 235, -120 130 Z'
const WING_OUTER =
  'M -180 30 C 170 130, 430 300, 575 560 C 660 720, 710 880, 735 1050'
const WING_INNER =
  'M -120 130 C 120 235, 330 385, 460 600 C 545 745, 590 900, 615 1065'
const WING_FINE_ONE =
  'M -60 90 C 200 190, 390 330, 505 545 C 580 690, 625 840, 650 1000'
const WING_FINE_TWO =
  'M 4 148 C 254 240, 424 372, 522 572 C 587 702, 627 846, 656 1012'

const STARS = Array.from({ length: 42 }, (_, i) => ({
  x: ((i * 137.508) % 1360) + 40,
  y: ((i * 71.3) % 460) + 30,
  r: i % 9 === 0 ? 1.6 : i % 4 === 0 ? 1 : 0.75,
  opacity: 0.12 + ((i * 37) % 40) / 210,
}))

const STREAKS = [698, 712, 724, 736, 748]

export function HeroVisual() {
  return (
    <div className="hero__media" aria-hidden="true">
      <div className="hero__grid" />
      <div className="hero__aurora hero__aurora--one" />
      <div className="hero__aurora hero__aurora--two" />

      <svg
        className="hero__waves"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        focusable="false"
        role="presentation"
      >
        <defs>
          <linearGradient id="wingFill" gradientUnits="userSpaceOnUse" x1="740" y1="1060" x2="-200" y2="20">
            <stop offset="0%" stopColor="#A9C6FF" stopOpacity="0.55" />
            <stop offset="45%" stopColor="#3E6FD6" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#16264A" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="edgeGrad" gradientUnits="userSpaceOnUse" x1="720" y1="1040" x2="-160" y2="40">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="1" />
            <stop offset="28%" stopColor="#C7D9FF" stopOpacity="0.62" />
            <stop offset="70%" stopColor="#7FA0E8" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#5F86D8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="beamGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#8FB4FF" stopOpacity="0" />
            <stop offset="55%" stopColor="#CFE0FF" stopOpacity="0.32" />
            <stop offset="100%" stopColor="#8FB4FF" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="streakGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#DCE7FF" stopOpacity="0" />
            <stop offset="40%" stopColor="#EAF1FF" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#DCE7FF" stopOpacity="0" />
          </linearGradient>
          <radialGradient id="coreGlow">
            <stop offset="0%" stopColor="#86AAFF" stopOpacity="0.5" />
            <stop offset="40%" stopColor="#2C5FCC" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#070B18" stopOpacity="0" />
          </radialGradient>
          <filter id="sheetBlur" x="-25%" y="-25%" width="150%" height="150%">
            <feGaussianBlur stdDeviation="22" />
          </filter>
          <filter id="microBlur" x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="0.9" />
          </filter>
        </defs>

        {[0, 1].map((side) => (
          <g key={side} transform={side === 1 ? 'translate(1440 0) scale(-1 1)' : undefined}>
            {/* soft sheet of light */}
            <path d={WING_BAND} fill="url(#wingFill)" filter="url(#sheetBlur)" />
            <path d={WING_INNER} fill="none" stroke="#6E9BFF" strokeWidth="26" opacity="0.22" filter="url(#sheetBlur)" />

            {/* luminous edges */}
            <path d={WING_OUTER} fill="none" stroke="url(#edgeGrad)" strokeWidth="1.7" />
            <path d={WING_INNER} fill="none" stroke="url(#edgeGrad)" strokeWidth="1.2" opacity="0.9" />
            <path d={WING_FINE_ONE} fill="none" stroke="url(#edgeGrad)" strokeWidth="0.9" opacity="0.5" />
            <path d={WING_FINE_TWO} fill="none" stroke="url(#edgeGrad)" strokeWidth="0.8" opacity="0.34" />
          </g>
        ))}

        {/* soft vertical beam under the hero copy */}
        <rect x="711" y="612" width="18" height="320" fill="url(#beamGrad)" opacity="0.6" filter="url(#microBlur)" />

        {/* horizon glow beneath the composition */}
        <ellipse cx="720" cy="862" rx="430" ry="120" fill="url(#coreGlow)" />
        <ellipse cx="720" cy="742" rx="170" ry="44" fill="url(#coreGlow)" opacity="0.85" />
        <path
          d="M120 322 C 480 236, 960 236, 1320 322"
          fill="none"
          stroke="#8FAEFF"
          strokeOpacity="0.1"
          strokeWidth="1"
        />

        {/* vertical light streaks */}
        <g stroke="url(#streakGrad)" strokeWidth="1.2" filter="url(#microBlur)">
          {STREAKS.map((x, i) => (
            <line
              key={x}
              x1={x}
              y1={596 + i * 5}
              x2={x}
              y2={792 - i * 6}
              opacity={i === 2 ? 0.95 : 0.55}
            />
          ))}
        </g>

        {/* particles */}
        <g fill="#E8EFFF">
          {STARS.map((star, i) => (
            <circle key={i} cx={star.x} cy={star.y} r={star.r} opacity={star.opacity} />
          ))}
        </g>
      </svg>

      <div className="hero__vignette" />
    </div>
  )
}
