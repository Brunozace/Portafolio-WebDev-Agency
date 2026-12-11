import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import spanish from '../data/spanish.json'

type Language = 'en' | 'es'
const translations: Record<string, string> = spanish
const LanguageContext = createContext({
  language: 'en' as Language,
  choose: (_language: Language) => {},
  t: (text: string) => text,
})
export const useLanguage = () => useContext(LanguageContext)

function initialLanguage(): Language {
  const requested = new URLSearchParams(location.search).get('lang')
  if (requested === 'es' || requested === 'en') return requested
  try { return localStorage.getItem('portfolio-language') === 'es' ? 'es' : 'en' }
  catch { return 'en' }
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState(initialLanguage)
  function choose(next: Language) {
    const url = new URL(location.href)
    url.searchParams.set('lang', next)
    history.replaceState(null, '', url)
    setLanguage(next)
  }
  useEffect(() => {
    document.documentElement.lang = language
    document.title = language === 'es'
      ? 'Bruno Sanchez | Diseño y desarrollo web profesional'
      : 'Bruno Sanchez | Professional Web Design & Development'
    try { localStorage.setItem('portfolio-language', language) } catch { /* Storage is optional. */ }
  }, [language])
  const t = (text: string) => language === 'es' ? translations[text] ?? text : text
  return <LanguageContext.Provider value={{ language, choose, t }}>{children}</LanguageContext.Provider>
}

export function LanguageSwitch() {
  const { language, choose } = useLanguage()
  return <div className="language-switch" role="group" aria-label={language === 'es' ? 'Idioma' : 'Language'}>
    {(['en', 'es'] as const).map(code => <button key={code} type="button" lang={code}
      aria-label={code === 'en' ? 'English' : 'Español'} aria-pressed={language === code}
      onClick={() => choose(code)}>{code.toUpperCase()}</button>)}
  </div>
}
