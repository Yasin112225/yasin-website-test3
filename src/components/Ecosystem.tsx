import { useState, type MouseEvent } from 'react'
import { useContent } from '../i18n/LanguageProvider'
import { SectionHead } from './SectionHead'
import { EcosystemVisual, type VisualKind } from './CardVisual'
import { Icon } from './Icon'
import { Reveal } from './Reveal'

const KINDS: VisualKind[] = ['industry', 'investment', 'software', 'business']

export function Ecosystem() {
  const { t } = useContent()
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  const trackPointer = (event: MouseEvent<HTMLElement>) => {
    const card = event.currentTarget
    const rect = card.getBoundingClientRect()
    card.style.setProperty('--mx', `${event.clientX - rect.left}px`)
    card.style.setProperty('--my', `${event.clientY - rect.top}px`)
  }

  return (
    <section className="section ecosystem" id="ecosystem">
      <div className="container">
        <SectionHead eyebrow={t.ecosystem.eyebrow} title={t.ecosystem.title} lead={t.ecosystem.lead} />

        <div className="eco-grid">
          {t.ecosystem.items.map((item, index) => {
            const isOpen = openIndex === index
            const pointsId = `eco-points-${index}`

            return (
              <Reveal key={item.title} delay={(index % 2) * 90} className="eco-wrap">
                <article className={`eco ${isOpen ? 'is-open' : ''}`} onMouseMove={trackPointer}>
                  <div className="eco__visual">
                    <EcosystemVisual kind={KINDS[index]} />
                    <span className="eco__number" aria-hidden="true">
                      {item.number}
                    </span>
                  </div>

                  <div className="eco__body">
                    <div className="eco__head">
                      <span className="eco__icon">
                        <Icon name={item.icon} size={19} />
                      </span>
                      <h3 className="eco__title">{item.title}</h3>
                    </div>

                    <p className="eco__text">{item.text}</p>
                    <p className="eco__tag">{item.tag}</p>

                    <button
                      type="button"
                      className="link-btn eco__toggle"
                      aria-expanded={isOpen}
                      aria-controls={pointsId}
                      onClick={() => setOpenIndex(isOpen ? null : index)}
                    >
                      <span>{isOpen ? t.ui.less : t.ui.more}</span>
                      <Icon name={isOpen ? 'close' : 'arrow'} size={15} className="icon--arrow" />
                    </button>

                    <div className="eco__points" id={pointsId} aria-hidden={!isOpen}>
                      <ul>
                        {item.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </article>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
