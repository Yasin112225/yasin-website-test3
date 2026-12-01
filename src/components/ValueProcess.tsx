import { useContent } from '../i18n/LanguageProvider'
import { SectionHead } from './SectionHead'
import { Icon } from './Icon'
import { Reveal } from './Reveal'
import { indexLabel } from '../utils/format'

export function ValueProcess() {
  const { t, lang } = useContent()

  return (
    <section className="section process" id="solutions">
      <div className="container">
        <SectionHead eyebrow={t.process.eyebrow} title={t.process.title} lead={t.process.lead} />

        <div className="process-grid">
          {t.process.items.map((item, index) => (
            <Reveal key={item.title} delay={(index % 3) * 80 + Math.floor(index / 3) * 40}>
              <article className="step">
                <div className="step__head">
                  <span className="step__icon">
                    <Icon name={item.icon} size={19} />
                  </span>
                  <span className="step__index" aria-hidden="true">
                    {indexLabel(index + 1, lang)}
                  </span>
                </div>
                <h3 className="step__title">{item.title}</h3>
                <p className="step__text">{item.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
