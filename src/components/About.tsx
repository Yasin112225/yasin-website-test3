import { useContent } from '../i18n/LanguageProvider'
import { Icon } from './Icon'
import { Reveal } from './Reveal'
import { indexLabel } from '../utils/format'

export function About() {
  const { t, lang } = useContent()

  return (
    <section className="section about" id="about">
      <div className="container about__grid">
        <div className="about__text">
          <Reveal>
            <span className="eyebrow">{t.about.eyebrow}</span>
          </Reveal>
          <Reveal delay={70}>
            <h2 className="section-title section-title--start">
              {t.about.line1}
              <br />
              <span className="accent-text">{t.about.line2}</span>
            </h2>
          </Reveal>
          <Reveal delay={140}>
            <p className="about__body">{t.about.body}</p>
          </Reveal>
          <Reveal delay={200}>
            <p className="about__body about__body--muted">{t.about.body2}</p>
          </Reveal>
          <Reveal delay={260}>
            <a className="btn btn--ghost" href="#network">
              {t.about.cta}
              <Icon name="arrowUpRight" size={16} />
            </a>
          </Reveal>
        </div>

        <Reveal delay={120} className="about__visual">
          <div className="about__halo" aria-hidden="true" />
          <div className="about__panel">
            <div className="about__panel-head">
              <span className="about__panel-dot" aria-hidden="true" />
              <span>{t.about.eyebrow}</span>
            </div>
            <ul className="pillars">
              {t.about.pillars.map((pillar, index) => (
                <li className="pillar" key={pillar.title}>
                  <span className="pillar__index" aria-hidden="true">
                    {indexLabel(index + 1, lang)}
                  </span>
                  <span className="pillar__main">
                    <span className="pillar__title">{pillar.title}</span>
                    <span className="pillar__text">{pillar.text}</span>
                  </span>
                  <Icon name="arrowUpRight" size={15} className="pillar__arrow" />
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
