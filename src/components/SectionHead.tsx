import type { ReactNode } from 'react'
import { Reveal } from './Reveal'

export function SectionHead({
  eyebrow,
  title,
  lead,
  align = 'center',
}: {
  eyebrow: string
  title: ReactNode
  lead?: string
  align?: 'center' | 'start'
}) {
  return (
    <header className={`section-head section-head--${align}`}>
      <Reveal>
        <span className="eyebrow">{eyebrow}</span>
      </Reveal>
      <Reveal delay={70}>
        <h2 className="section-title">{title}</h2>
      </Reveal>
      {lead ? (
        <Reveal delay={130}>
          <p className="section-lead">{lead}</p>
        </Reveal>
      ) : null}
    </header>
  )
}
