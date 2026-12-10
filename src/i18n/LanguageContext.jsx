/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { translate } from './translations.js'

const LanguageContext = createContext(null)
const storageKey = 'federico-velez-language'

function getInitialLanguage() {
  const sharedLanguage = new URLSearchParams(window.location.search).get('lang')
  if (sharedLanguage === 'en' || sharedLanguage === 'es') return sharedLanguage
  return window.localStorage.getItem(storageKey) === 'en' ? 'en' : 'es'
}

export function LanguageProvider({ children }) {
  const [language, setLanguageState] = useState(getInitialLanguage)

  const setLanguage = nextLanguage => {
    const next = nextLanguage === 'en' ? 'en' : 'es'
    setLanguageState(next)
    window.localStorage.setItem(storageKey, next)
    const url = new URL(window.location.href)
    if (next === 'en') url.searchParams.set('lang', 'en')
    else url.searchParams.delete('lang')
    window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`)
  }

  useEffect(() => {
    document.documentElement.lang = language
    document.documentElement.dir = 'ltr'
  }, [language])

  useEffect(() => {
    const syncSharedLanguage = () => {
      const sharedLanguage = new URLSearchParams(window.location.search).get('lang')
      if (sharedLanguage === 'en' || sharedLanguage === 'es') setLanguageState(sharedLanguage)
    }
    window.addEventListener('popstate', syncSharedLanguage)
    return () => window.removeEventListener('popstate', syncSharedLanguage)
  }, [])

  const value = useMemo(() => ({
    language,
    setLanguage,
    t: source => translate(language, source),
  }), [language])

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (!context) throw new Error('useLanguage must be used within LanguageProvider')
  return context
}
