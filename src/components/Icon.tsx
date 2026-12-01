import type { ReactNode } from 'react'

export type IconName =
  | 'network'
  | 'gear'
  | 'chip'
  | 'chart'
  | 'bridge'
  | 'search'
  | 'layers'
  | 'compass'
  | 'link'
  | 'play'
  | 'trend'
  | 'arrow'
  | 'arrowUpRight'
  | 'close'
  | 'mail'
  | 'copy'
  | 'check'

const glyphs: Record<IconName, ReactNode> = {
  network: (
    <>
      <circle cx="12" cy="5" r="2.1" />
      <circle cx="5" cy="18.5" r="2.1" />
      <circle cx="19" cy="18.5" r="2.1" />
      <path d="M10.6 6.9 6.4 16.5M13.4 6.9l4.2 9.6M7.1 18.5h9.8" />
    </>
  ),
  gear: (
    <>
      <circle cx="12" cy="12" r="3.4" />
      <path d="M12 3v2.4M12 18.6V21M3 12h2.4M18.6 12H21M5.6 5.6l1.7 1.7M16.7 16.7l1.7 1.7M18.4 5.6l-1.7 1.7M7.3 16.7l-1.7 1.7" />
      <circle cx="12" cy="12" r="6.4" opacity="0.45" />
    </>
  ),
  chip: (
    <>
      <rect x="7" y="7" width="10" height="10" rx="2.2" />
      <rect x="10.6" y="10.6" width="2.8" height="2.8" rx="0.8" opacity="0.7" />
      <path d="M10 4v3M14 4v3M10 17v3M14 17v3M4 10h3M4 14h3M17 10h3M17 14h3" />
    </>
  ),
  chart: (
    <>
      <path d="M4 19.2V4.8M4 19.2h16" />
      <path d="m7.6 15 3.4-4 2.6 2.4 4.4-5.6" />
      <circle cx="18" cy="7.8" r="1.4" />
    </>
  ),
  bridge: (
    <>
      <path d="M3.2 18V10a8.8 8.8 0 0 1 17.6 0v8" />
      <path d="M7.4 18v-7.4M16.6 18v-7.4M3.2 18h17.6" />
      <path d="M7.4 13.4h9.2" opacity="0.55" />
    </>
  ),
  search: (
    <>
      <circle cx="11" cy="11" r="6.2" />
      <path d="m15.6 15.6 4.4 4.4" />
    </>
  ),
  layers: (
    <>
      <path d="m12 3.4 8 4.2-8 4.2-8-4.2 8-4.2Z" />
      <path d="m4 12.4 8 4.2 8-4.2M4 16.8l8 4.2 8-4.2" opacity="0.7" />
    </>
  ),
  compass: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="m15.4 8.6-2 5.4-4.8 2 2-5.4 4.8-2Z" />
    </>
  ),
  link: (
    <>
      <path d="M10.2 13.6a4.4 4.4 0 0 0 6.2 0l2.2-2.2a4.4 4.4 0 0 0-6.2-6.2l-1.2 1.2" />
      <path d="M13.8 10.4a4.4 4.4 0 0 0-6.2 0l-2.2 2.2a4.4 4.4 0 0 0 6.2 6.2l1.2-1.2" />
    </>
  ),
  play: (
    <>
      <circle cx="12" cy="12" r="8.6" />
      <path d="m10.4 9.2 5 2.8-5 2.8V9.2Z" />
    </>
  ),
  trend: (
    <>
      <path d="m3.6 16.8 5.4-5.4 3.6 3.6 6.6-7.4" />
      <path d="M14.6 7h4.8v4.8" />
    </>
  ),
  arrow: <path d="M4.4 12h15.2M13.6 6l6 6-6 6" />,
  arrowUpRight: <path d="M7 17 17 7M7.8 7H17v9.2" />,
  close: <path d="M6.2 6.2l11.6 11.6M17.8 6.2 6.2 17.8" />,
  mail: (
    <>
      <rect x="3.2" y="5.6" width="17.6" height="12.8" rx="2.4" />
      <path d="m4.6 8 6.2 4.6a2 2 0 0 0 2.4 0L19.4 8" />
    </>
  ),
  copy: (
    <>
      <rect x="8.6" y="8.6" width="11" height="11" rx="2.2" />
      <path d="M15.4 5.4H6.8A2.4 2.4 0 0 0 4.4 7.8v8.6" opacity="0.7" />
    </>
  ),
  check: <path d="m4.8 12.6 4.6 4.6L19.2 7" />,
}

export function Icon({
  name,
  size = 20,
  className,
}: {
  name: IconName
  size?: number
  className?: string
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      {glyphs[name]}
    </svg>
  )
}
