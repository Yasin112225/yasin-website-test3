import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { content, type Content, type Lang } from '../content'

type LanguageValue = {
  lang: Lang
  dir: 'ltr' | 'rtl'
  t: Content
  setLang: (lang: Lang) => void
  toggle: () => void
}

const LanguageContext = createContext<LanguageValue | null>(null)

const STORAGE_KEY = 'yasin-lang'

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) === 'fa' ? 'fa' : 'en'
    } catch {
      return 'en'
    }
  })

  useEffect(() => {
    const root = document.documentElement
    root.lang = lang
    root.dir = lang === 'fa' ? 'rtl' : 'ltr'
    document.title = content[lang].meta.title === 'YASIN'
      ? 'YASIN — Connecting Industry, Technology & Opportunity'
      : 'یاسین — پیوند صنعت، فناوری و فرصت'
    try {
      localStorage.setItem(STORAGE_KEY, lang)
    } catch {
      /* storage may be unavailable; language still works for the session */
    }
  }, [lang])

  const value = useMemo<LanguageValue>(
    () => ({
      lang,
      dir: lang === 'fa' ? 'rtl' : 'ltr',
      t: content[lang],
      setLang,
      toggle: () => setLang((current) => (current === 'en' ? 'fa' : 'en')),
    }),
    [lang],
  )

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useContent() {
  const value = useContext(LanguageContext)
  if (!value) throw new Error('useContent must be used inside LanguageProvider')
  return value
}
