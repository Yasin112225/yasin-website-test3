import { useEffect, useRef, useState } from 'react'
import { useContent } from '../i18n/LanguageProvider'
import { SectionHead } from './SectionHead'
import { ProjectVisual } from './CardVisual'
import { Icon } from './Icon'
import { Reveal } from './Reveal'
import { indexLabel } from '../utils/format'

export function Projects() {
  const { t, lang } = useContent()
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const closeRef = useRef<HTMLButtonElement>(null)
  const lastFocused = useRef<HTMLElement | null>(null)

  useEffect(() => {
    if (openIndex === null) return

    lastFocused.current = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpenIndex(null)
    }
    document.addEventListener('keydown', onKey)
    const timer = window.setTimeout(() => closeRef.current?.focus(), 40)

    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKey)
      window.clearTimeout(timer)
      lastFocused.current?.focus()
    }
  }, [openIndex])

  const project = openIndex === null ? null : t.projects.items[openIndex]

  return (
    <section className="section projects" id="projects">
      <div className="container">
        <SectionHead eyebrow={t.projects.eyebrow} title={t.projects.title} lead={t.projects.lead} />

        <div className="projects__grid">
          {t.projects.items.map((item, index) => (
            <Reveal key={item.title} delay={(index % 2) * 90} className="project-wrap">
              <article className="project">
                <div className="project__art">
                  <ProjectVisual index={index} />
                  <span className="project__index" aria-hidden="true">
                    {indexLabel(index + 1, lang)}
                  </span>
                  <span className="project__cat">{item.category}</span>
                </div>

                <div className="project__body">
                  <h3 className="project__title">{item.title}</h3>
                  <p className="project__text">{item.text}</p>
                  <button
                    type="button"
                    className="link-btn project__explore"
                    onClick={() => setOpenIndex(index)}
                    aria-haspopup="dialog"
                  >
                    <span>
                      {t.projects.explore} — {item.title}
                    </span>
                    <Icon name="arrowUpRight" size={15} />
                  </button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={100}>
          <p className="projects__footnote">{t.projects.footnote}</p>
        </Reveal>
      </div>

      {project ? (
        <div
          className="dialog"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpenIndex(null)
          }}
        >
          <div className="dialog__panel" role="dialog" aria-modal="true" aria-labelledby="project-dialog-title">
            <button
              ref={closeRef}
              type="button"
              className="dialog__close"
              onClick={() => setOpenIndex(null)}
              aria-label={t.ui.close}
            >
              <Icon name="close" size={18} />
            </button>

            <span className="eyebrow">{t.projects.dialogLabel}</span>
            <span className="dialog__cat">{project.category}</span>
            <h3 className="dialog__title" id="project-dialog-title">
              {project.title}
            </h3>
            <p className="dialog__text">{project.overview}</p>

            <ul className="dialog__points">
              {project.points.map((point) => (
                <li key={point}>
                  <Icon name="check" size={15} />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <a className="btn btn--primary dialog__cta" href="#contact" onClick={() => setOpenIndex(null)}>
              {t.projects.discuss}
              <Icon name="arrow" size={16} className="icon--arrow" />
            </a>
          </div>
        </div>
      ) : null}
    </section>
  )
}
