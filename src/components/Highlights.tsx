import { useContent } from '../i18n/LanguageProvider'
import { Icon } from './Icon'
import { Reveal } from './Reveal'

export function Highlights() {
  const { t } = useContent()

  return (
    <section className="highlights" aria-label={t.highlights.items.map((item) => item.title).join(', ')}>
      <div className="container highlights__grid">
        {t.highlights.items.map((item, index) => (
          <Reveal key={item.title} delay={index * 90} className="highlight-wrap">
            <article className="highlight">
              <div className="highlight__top">
                <span className="highlight__icon">
                  <Icon name={item.icon} size={18} />
                </span>
                <span className="highlight__kicker">{item.kicker}</span>
              </div>
              <h3 className="highlight__title">{item.title}</h3>
              <p className="highlight__text">{item.text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
