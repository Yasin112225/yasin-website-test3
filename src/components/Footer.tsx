import { useContent } from '../i18n/LanguageProvider'
import { contact } from '../content'
import { Logo } from './Logo'
import { Icon } from './Icon'

export function Footer() {
  const { t } = useContent()

  const scrollToTop = () => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' })
  }

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__top">
          <div className="footer__brand">
            <a href="#home" className="footer__logo" aria-label="YASIN — home">
              <Logo />
            </a>
            <p className="footer__tagline">{t.footer.tagline}</p>
          </div>

          <nav className="footer__col" aria-label={t.footer.columns.menu}>
            <h3 className="footer__heading">{t.footer.columns.menu}</h3>
            <ul className="footer__list">
              {t.nav.links.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="footer__col">
            <h3 className="footer__heading">{t.footer.columns.areas}</h3>
            <ul className="footer__list">
              {t.footer.areas.map((area) => (
                <li key={area}>
                  <a href="#ecosystem">{area}</a>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h3 className="footer__heading">{t.footer.columns.contact}</h3>
            <p className="footer__note">{t.footer.contactNote}</p>
            <a className="footer__mail" href={`mailto:${contact.email}`}>
              <Icon name="mail" size={15} />
              {contact.email}
            </a>
          </div>
        </div>

        <div className="footer__bottom">
          <span className="footer__rights">{t.footer.rights}</span>
          <button type="button" className="footer__to-top" onClick={scrollToTop}>
            {t.ui.backToTop}
            <Icon name="arrowUpRight" size={14} />
          </button>
        </div>
      </div>
    </footer>
  )
}
