import { useState } from 'react'
import { useContent } from '../i18n/LanguageProvider'
import { SectionHead } from './SectionHead'
import { Icon } from './Icon'
import { Reveal } from './Reveal'

const POSITIONS = ['top', 'right', 'bottom', 'left'] as const

export function BusinessNetwork() {
  const { t } = useContent()
  const [active, setActive] = useState<number | null>(null)

  return (
    <section className="section network" id="network">
      <div className="container">
        <SectionHead eyebrow={t.network.eyebrow} title={t.network.title} lead={t.network.lead} />

        <Reveal delay={80}>
          <div className={`network__stage ${active !== null ? 'has-active' : ''}`}>
            <div className="network__halo" aria-hidden="true" />

            <svg className="network__orbits" viewBox="0 0 1000 580" preserveAspectRatio="none" aria-hidden="true" focusable="false">
              <g className="network__orbits-g">
                <ellipse cx="500" cy="290" rx="340" ry="248" />
                <ellipse cx="500" cy="290" rx="262" ry="190" />
                <ellipse cx="500" cy="290" rx="186" ry="136" />
              </g>
              <g className="network__ticks">
                {Array.from({ length: 24 }, (_, index) => {
                  const angle = (index / 24) * Math.PI * 2
                  const inner = 246
                  const outer = 256
                  return (
                    <line
                      key={index}
                      x1={500 + Math.cos(angle) * inner}
                      y1={290 + Math.sin(angle) * inner * 0.73}
                      x2={500 + Math.cos(angle) * outer}
                      y2={290 + Math.sin(angle) * outer * 0.73}
                    />
                  )
                })}
              </g>
            </svg>

            <svg
              className="network__lines"
              viewBox="0 0 1000 560"
              preserveAspectRatio="none"
              aria-hidden="true"
              focusable="false"
            >
              <defs>
                <linearGradient id="netLine" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#8FB0FF" stopOpacity="0.5" />
                  <stop offset="100%" stopColor="#397BFF" stopOpacity="0.08" />
                </linearGradient>
              </defs>

              <g className="network__line-group">
                {[
                  'M500 272 C 500 190 500 120 500 66',
                  'M528 280 C 640 280 760 280 878 280',
                  'M500 288 C 500 370 500 440 500 496',
                  'M472 280 C 360 280 240 280 118 280',
                ].map((d, index) => (
                  <g key={d} className={active === index ? 'is-active' : ''}>
                    <path d={d} className="network__line-glow" />
                    <path d={d} className="network__line-base" />
                    <path d={d} className="network__line-flow" />
                  </g>
                ))}
              </g>

              <g fill="#C6D8FF" opacity="0.55">
                <circle cx="500" cy="66" r="3" />
                <circle cx="878" cy="280" r="3" />
                <circle cx="500" cy="496" r="3" />
                <circle cx="118" cy="280" r="3" />
              </g>
            </svg>

            <div className="network__core">
              <span className="network__ring network__ring--outer" aria-hidden="true" />
              <span className="network__ring network__ring--inner" aria-hidden="true" />
              <span className="network__core-inner">
                <span className="network__core-word">YASIN</span>
                <span className="network__core-sub">{t.network.centerSub}</span>
              </span>
            </div>

            {t.network.nodes.map((node, index) => (
              <div
                key={node.title}
                className={`network__node network__node--${POSITIONS[index]} ${
                  active === index ? 'is-active' : ''
                }`}
                onMouseEnter={() => setActive(index)}
                onMouseLeave={() => setActive(null)}
              >
                <span className="network__node-icon">
                  <Icon name={node.icon} size={18} />
                </span>
                <span className="network__node-copy">
                  <span className="network__node-title">{node.title}</span>
                  <span className="network__node-text">{node.text}</span>
                </span>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal delay={140}>
          <p className="network__note">{t.network.note}</p>
        </Reveal>
      </div>
    </section>
  )
}
