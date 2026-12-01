import { useEffect, useState } from 'react'
import { useContent } from '../i18n/LanguageProvider'
import { contact } from '../content'
import { Logo } from './Logo'
import { Icon } from './Icon'

export function Navbar() {
  const { t, lang, setLang } = useContent()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('#home')

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    const nodes = t.nav.links
      .map((link) => document.getElementById(link.href.slice(1)))
      .filter((node): node is HTMLElement => node !== null)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)
        if (visible.length > 0) setActive(`#${visible[0].target.id}`)
      },
      { rootMargin: '-48% 0px -46% 0px', threshold: 0 },
    )

    nodes.forEach((node) => observer.observe(node))
    return () => observer.disconnect()
  }, [t.nav.links])

  useEffect(() => {
    if (!open) return
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  useEffect(() => {
    const media = window.matchMedia('(min-width: 981px)')
    const onChange = () => {
      if (media.matches) setOpen(false)
    }
    media.addEventListener('change', onChange)
    return () => media.removeEventListener('change', onChange)
  }, [])

  const close = () => setOpen(false)

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <nav className="nav" aria-label="Primary">
        <a className="nav__brand" href="#home" aria-label="YASIN — home">
          <Logo />
        </a>

        <ul className="nav__links">
          {t.nav.links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`nav__link ${active === link.href ? 'is-active' : ''}`}
                aria-current={active === link.href ? 'true' : undefined}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="nav__actions">
          <div className="lang" role="group" aria-label={t.ui.switchLang}>
            <button
              type="button"
              className={lang === 'en' ? 'is-active' : ''}
              aria-pressed={lang === 'en'}
              onClick={() => setLang('en')}
            >
              EN
            </button>
            <button
              type="button"
              className={lang === 'fa' ? 'is-active' : ''}
              aria-pressed={lang === 'fa'}
              onClick={() => setLang('fa')}
            >
              FA
            </button>
          </div>

          <a className="btn btn--primary btn--sm nav__cta" href="#contact" onClick={close}>
            {t.nav.cta}
          </a>

          <button
            type="button"
            className="burger"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? t.ui.menuClose : t.ui.menuOpen}
            onClick={() => setOpen((value) => !value)}
          >
            <span />
            <span />
          </button>
        </div>
      </nav>

      {open ? (
        <div className="mobile" id="mobile-nav">
          <div className="mobile__sheet">
            <ul className="mobile__links">
              {t.nav.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href} onClick={close}>
                    <span>{link.label}</span>
                    <Icon name="arrowUpRight" size={18} />
                  </a>
                </li>
              ))}
            </ul>
            <div className="mobile__footer">
              <a className="btn btn--primary" href="#contact" onClick={close}>
                {t.nav.cta}
              </a>
              <a className="mobile__mail" href={`mailto:${contact.email}`}>
                <Icon name="mail" size={16} />
                {contact.email}
              </a>
            </div>
          </div>
          <div className="mobile__scrim" onClick={close} aria-hidden="true" />
        </div>
      ) : null}
    </header>
  )
}
