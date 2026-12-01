import { useContent } from '../i18n/LanguageProvider'
import { HeroVisual } from './HeroVisual'
import { Icon } from './Icon'
import { Reveal } from './Reveal'

export function Hero() {
  const { t } = useContent()

  return (
    <section className="hero" id="home">
      <HeroVisual />

      <div className="container hero__inner">
        <Reveal>
          <span className="eyebrow eyebrow--pill">
            <span className="eyebrow__dot" />
            {t.hero.eyebrow}
          </span>
        </Reveal>

        <Reveal delay={90}>
          <h1 className="hero__title">
            <span className="hero__line">{t.hero.line1}</span>
            <span className="hero__line hero__line--accent">{t.hero.line2}</span>
          </h1>
        </Reveal>

        <Reveal delay={180}>
          <p className="hero__lead">{t.hero.lead}</p>
        </Reveal>

        <Reveal delay={260}>
          <div className="hero__actions">
            <a className="btn btn--primary" href={t.hero.primary.href}>
              {t.hero.primary.label}
              <Icon name="arrow" size={17} className="icon--arrow" />
            </a>
            <a className="btn btn--ghost" href={t.hero.secondary.href}>
              {t.hero.secondary.label}
            </a>
          </div>
        </Reveal>

        <Reveal delay={380}>
          <div className="hero__scroll">
            <span className="hero__scroll-line" aria-hidden="true" />
            <span>{t.hero.scroll}</span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
