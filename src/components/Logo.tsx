export function Logo() {
  return (
    <span className="brand">
      <span className="brand__mark" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinecap="round">
          <path d="M5.5 5.2 12 12.4l6.5-7.2" opacity="0.95" />
          <path d="M12 12.4v6.6" opacity="0.55" />
        </svg>
      </span>
      <span className="brand__word">YASIN</span>
    </span>
  )
}
