import { LanguageProvider, useContent } from './i18n/LanguageProvider'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Highlights } from './components/Highlights'
import { About } from './components/About'
import { Ecosystem } from './components/Ecosystem'
import { ValueProcess } from './components/ValueProcess'
import { BusinessNetwork } from './components/BusinessNetwork'
import { Projects } from './components/Projects'
import { ContactCTA } from './components/ContactCTA'
import { Footer } from './components/Footer'

function Site() {
  const { t } = useContent()

  return (
    <>
      <div className="site-bg" aria-hidden="true" />
      <a className="skip-link" href="#home">
        {t.ui.skip}
      </a>
      <Navbar />
      <main>
        <Hero />
        <Highlights />
        <About />
        <Ecosystem />
        <ValueProcess />
        <BusinessNetwork />
        <Projects />
        <ContactCTA />
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <LanguageProvider>
      <Site />
    </LanguageProvider>
  )
}
