'use client'

import { createContext, useContext, useState, useEffect, ReactNode } from 'react'
import { Language, translations, Translations } from './translations'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: Translations
  dir: 'rtl' | 'ltr'
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('en')
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    // Retrieve saved language
    const savedLang = localStorage.getItem('language') as Language
    if (savedLang && (savedLang === 'ar' || savedLang === 'en' || savedLang === 'ku')) {
      setLanguageState(savedLang)
    }
    setMounted(true)
  }, [])

  useEffect(() => {
    if (mounted) {
      // Save language and update page direction
      localStorage.setItem('language', language)
      document.documentElement.lang = language
      // Arabic and Kurdish are right-to-left
      document.documentElement.dir = (language === 'ar' || language === 'ku') ? 'rtl' : 'ltr'
    }
  }, [language, mounted])

  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
  }

  const value: LanguageContextType = {
    language,
    setLanguage,
    t: translations[language],
    dir: (language === 'ar' || language === 'ku') ? 'rtl' : 'ltr',
  }

  // Avoid hydration mismatch
  if (!mounted) {
    return (
      <LanguageContext.Provider value={{ ...value, language: 'en', t: translations.en, dir: 'ltr' }}>
        {children}
      </LanguageContext.Provider>
    )
  }

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguage() {
  const context = useContext(LanguageContext)
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}
