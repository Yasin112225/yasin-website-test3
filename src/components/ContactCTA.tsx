import { useEffect, useRef, useState } from 'react'
import { useContent } from '../i18n/LanguageProvider'
import { contact } from '../content'
import { Icon } from './Icon'
import { Reveal } from './Reveal'

export function ContactCTA() {
  const { t, lang } = useContent()
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  const subject = encodeURIComponent(lang === 'fa' ? 'درخواست همکاری با یاسین' : 'YASIN — Partnership enquiry')

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email)
      setCopied(true)
      window.clearTimeout(timer.current)
      timer.current = window.setTimeout(() => setCopied(false), 2200)
    } catch {
      window.location.href = `mailto:${contact.email}?subject=${subject}`
    }
  }

  return (
    <section className="section contact" id="contact">
      <div className="container">
        <Reveal>
          <div className="contact__panel">
            <div className="contact__glow" aria-hidden="true" />
            <div className="contact__lines" aria-hidden="true" />

            <span className="eyebrow">{t.cta.eyebrow}</span>
            <h2 className="contact__title">{t.cta.title}</h2>
            <p className="contact__text">{t.cta.text}</p>

            <div className="contact__actions">
              <a className="btn btn--primary" href={`mailto:${contact.email}?subject=${subject}`}>
                {t.cta.primary}
                <Icon name="arrow" size={17} className="icon--arrow" />
              </a>
              <button type="button" className="btn btn--ghost contact__copy" onClick={copyEmail}>
                <Icon name={copied ? 'check' : 'copy'} size={16} />
                <span>{copied ? t.cta.copied : contact.email}</span>
              </button>
            </div>

            <p className="contact__note">
              {t.cta.direct}{' '}
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
            </p>

            <span className="visually-hidden" role="status" aria-live="polite">
              {copied ? t.cta.copied : ''}
            </span>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
