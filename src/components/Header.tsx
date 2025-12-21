'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBars, FaTimes, FaWhatsapp, FaPhone } from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi'
import { useLanguage } from '@/lib/LanguageContext'
import LanguageSwitcher from './LanguageSwitcher'

const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const { t, dir } = useLanguage()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/services', label: t.nav.services },
    { href: 'https://nine-soft.com/shop', label: t.nav.store, external: true },
    { href: '/portfolio', label: t.nav.portfolio },
    { href: '/contact', label: t.nav.contact },
  ]

  return (
    <>
      {/* Top Bar */}
      <div className={`hidden lg:block transition-all duration-300 ${isScrolled ? 'h-0 opacity-0 overflow-hidden' : 'h-auto opacity-100'}`}>
        <div className="bg-secondary-900 text-white py-2">
          <div className="container mx-auto px-4">
            <div className="flex items-center justify-between text-sm">
              <div className="flex items-center gap-6">
                <a href="tel:+9647713863214" className="flex items-center gap-2 hover:text-primary-400 transition-colors">
                  <FaPhone className="text-primary-500" />
                  <span dir="ltr">+964 771 386 3214</span>
                </a>
                <a href="https://wa.me/9647713863214" className="flex items-center gap-2 hover:text-primary-400 transition-colors">
                  <FaWhatsapp className="text-primary-500" />
                  <span>{t.header.whatsapp}</span>
                </a>
              </div>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-2">
                  <HiSparkles className="text-primary-500" />
                  <span>{t.header.topBarText}</span>
                </div>
                <LanguageSwitcher />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-xl shadow-lg shadow-gray-200/50 py-3'
            : 'bg-transparent py-5 lg:top-10'
        }`}
      >
        <nav className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <div className={`w-12 h-12 rounded-2xl overflow-hidden transition-all duration-300 group-hover:scale-110 ${isScrolled ? 'shadow-lg' : 'shadow-xl'}`}>
                  <div className="w-full h-full bg-gradient-to-br from-primary-400 via-primary-500 to-primary-600 flex items-center justify-center">
                    <span className="text-white font-bold text-2xl">9</span>
                  </div>
                </div>
                <div className="absolute -inset-1 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl blur opacity-30 group-hover:opacity-50 transition-opacity -z-10"></div>
              </div>
              <div className="flex flex-col">
                <span className={`font-bold text-xl transition-colors ${isScrolled ? 'text-secondary-800' : 'text-white'}`}>
                  NINE<span className="text-primary-500">SOFT</span>
                </span>
                <span className={`text-xs transition-colors ${isScrolled ? 'text-secondary-500' : 'text-white/80'}`}>
                  {t.header.slogan}
                </span>
              </div>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-1">
              {navLinks.map((link) => (
                link.external ? (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-300 relative group ${
                      isScrolled 
                        ? 'text-secondary-700 hover:text-primary-600 hover:bg-primary-50' 
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {link.label}
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary-500 transition-all duration-300 group-hover:w-1/2 rounded-full"></span>
                  </a>
                ) : (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-5 py-2.5 rounded-xl font-medium transition-all duration-300 relative group ${
                      isScrolled 
                        ? 'text-secondary-700 hover:text-primary-600 hover:bg-primary-50' 
                        : 'text-white/90 hover:text-white hover:bg-white/10'
                    }`}
                  >
                    {link.label}
                    <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-0 h-0.5 bg-primary-500 transition-all duration-300 group-hover:w-1/2 rounded-full"></span>
                  </Link>
                )
              ))}
            </div>

            {/* CTA */}
            <div className="hidden lg:flex items-center gap-4">
              <Link 
                href="/contact" 
                className="bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold py-3 px-6 rounded-xl transition-all duration-300 shadow-lg shadow-primary-500/30 hover:shadow-xl hover:shadow-primary-500/40 transform hover:-translate-y-0.5"
              >
                {t.nav.startProject}
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`lg:hidden p-3 rounded-xl transition-all duration-300 ${
                isScrolled 
                  ? 'text-secondary-800 hover:bg-gray-100' 
                  : 'text-white hover:bg-white/10'
              }`}
            >
              {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          <AnimatePresence>
            {isMobileMenuOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="lg:hidden mt-4 overflow-hidden"
              >
                <div className="bg-white rounded-3xl shadow-2xl border border-gray-100 p-6">
                  <div className="space-y-2">
                    {navLinks.map((link, index) => (
                      <motion.div
                        key={link.href}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        {link.external ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block py-3.5 px-5 rounded-2xl text-secondary-700 font-medium hover:bg-gradient-to-r hover:from-primary-50 hover:to-primary-100 hover:text-primary-600 transition-all duration-300"
                          >
                            {link.label}
                          </a>
                        ) : (
                          <Link
                            href={link.href}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="block py-3.5 px-5 rounded-2xl text-secondary-700 font-medium hover:bg-gradient-to-r hover:from-primary-50 hover:to-primary-100 hover:text-primary-600 transition-all duration-300"
                          >
                            {link.label}
                          </Link>
                        )}
                      </motion.div>
                    ))}
                  </div>
                  
                  <div className="border-t border-gray-100 mt-4 pt-4 space-y-3">
                    <a 
                      href="tel:+9647713863214"
                      className="flex items-center gap-3 py-3 px-5 rounded-2xl text-secondary-600 hover:bg-gray-50 transition-colors"
                    >
                      <FaPhone className="text-primary-500" />
                      <span dir="ltr">+964 771 386 3214</span>
                    </a>
                    <Link
                      href="/contact"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block text-center bg-gradient-to-r from-primary-500 to-primary-600 text-white font-semibold py-4 px-6 rounded-2xl shadow-lg"
                    >
                      {t.nav.startProject}
                    </Link>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </nav>
      </header>
    </>
  )
}

export default Header
