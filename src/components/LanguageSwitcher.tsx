'use client'

import { useLanguage } from '@/lib/LanguageContext'
import { useState } from 'react'

export default function LanguageSwitcher() {
  const { language, setLanguage } = useLanguage()

  const languages = [
    { code: 'ar', label: 'AR' },
    { code: 'ku', label: 'KU' },
    { code: 'en', label: 'EN' },
  ]

  return (
    <div className="flex items-center gap-1 bg-white/10 rounded-full p-1 backdrop-blur-sm border border-white/10">
      {languages.map((lang) => (
        <button
          key={lang.code}
          onClick={() => setLanguage(lang.code as 'ar' | 'en' | 'ku')}
          className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300 ${
            language === lang.code
              ? 'bg-primary-500 text-white shadow-lg'
              : 'text-white/70 hover:text-white hover:bg-white/10'
          }`}
        >
          {lang.label}
        </button>
      ))}
    </div>
  )
}
