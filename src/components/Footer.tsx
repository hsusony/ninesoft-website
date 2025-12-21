'use client'

import Link from 'next/link'
import { FaFacebook, FaTwitter, FaInstagram, FaLinkedin, FaWhatsapp, FaEnvelope, FaPhone, FaMapMarkerAlt, FaTelegram, FaYoutube, FaArrowUp, FaHeart } from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi'
import { useLanguage } from '@/lib/LanguageContext'

const Footer = () => {
  const currentYear = new Date().getFullYear()
  const { t, language } = useLanguage()

  const quickLinks = [
    { href: '/', label: t.nav.home },
    { href: '/about', label: t.nav.about },
    { href: '/services', label: t.nav.services },
    { href: 'https://nine-soft.com/shop', label: t.nav.store, external: true },
    { href: '/portfolio', label: t.nav.portfolio },
    { href: '/contact', label: t.nav.contact },
  ]

  const services = [
    { href: 'https://nine-soft.com/shop', label: t.footer.erpSystem, external: true },
    { href: 'https://nine-soft.com/shop', label: t.footer.delegatesApp, external: true },
    { href: 'https://nine-soft.com/shop', label: t.footer.restaurantSystem, external: true },
    { href: 'https://nine-soft.com/shop', label: t.footer.archiveSystem, external: true },
    { href: '/services', label: t.footer.websiteDesign },
  ]

  const socialLinks = [
    { href: 'https://www.facebook.com/nine.soft.iraq', icon: FaFacebook, label: 'Facebook', color: 'hover:bg-blue-600' },
    { href: 'https://t.me/nine9soft', icon: FaTelegram, label: 'Telegram', color: 'hover:bg-sky-500' },
    { href: 'https://www.instagram.com/nine.soft', icon: FaInstagram, label: 'Instagram', color: 'hover:bg-pink-600' },
    { href: 'https://www.youtube.com/@nine-software/playlists', icon: FaYoutube, label: 'YouTube', color: 'hover:bg-red-600' },
    { href: 'https://wa.me/9647713863214', icon: FaWhatsapp, label: 'WhatsApp', color: 'hover:bg-green-600' },
  ]

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-gradient-to-b from-secondary-900 to-secondary-950 text-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500/5 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-[100px]"></div>
      
      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-xl shadow-primary-500/30 hover:shadow-primary-500/50 transition-all duration-300 hover:-translate-y-1/2 hover:scale-110 z-10"
      >
        <FaArrowUp className="text-white text-lg" />
      </button>

      {/* Main Footer */}
      <div className="container mx-auto px-4 pt-24 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-14 h-14 bg-gradient-to-br from-primary-400 via-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/30">
                <span className="text-white font-bold text-3xl">9</span>
              </div>
              <div>
                <h3 className="font-bold text-2xl">
                  NINE<span className="text-primary-500">SOFT</span>
                </h3>
                <span className="text-sm text-gray-400">{t.header.slogan}</span>
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed mb-6">
              {t.footer.description}
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social, index) => (
                <a
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-11 h-11 bg-secondary-800 rounded-xl flex items-center justify-center ${social.color} transition-all duration-300 hover:scale-110`}
                  aria-label={social.label}
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-8 h-1 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"></span>
              {t.footer.quickLinks}
            </h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  {link.external ? (
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-primary-500 transition-all duration-300 flex items-center gap-3 group"
                    >
                      <span className="w-2 h-2 bg-primary-500/50 rounded-full group-hover:bg-primary-500 transition-colors"></span>
                      {link.label}
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-gray-400 hover:text-primary-500 transition-all duration-300 flex items-center gap-3 group"
                    >
                      <span className="w-2 h-2 bg-primary-500/50 rounded-full group-hover:bg-primary-500 transition-colors"></span>
                      {link.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-8 h-1 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"></span>
              {t.footer.ourServices}
            </h4>
            <ul className="space-y-3">
              {services.map((service, index) => (
                <li key={index}>
                  {service.external ? (
                    <a
                      href={service.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-primary-500 transition-all duration-300 flex items-center gap-3 group"
                    >
                      <span className="w-2 h-2 bg-primary-500/50 rounded-full group-hover:bg-primary-500 transition-colors"></span>
                      {service.label}
                    </a>
                  ) : (
                    <Link
                      href={service.href}
                      className="text-gray-400 hover:text-primary-500 transition-all duration-300 flex items-center gap-3 group"
                    >
                      <span className="w-2 h-2 bg-primary-500/50 rounded-full group-hover:bg-primary-500 transition-colors"></span>
                      {service.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-bold mb-6 flex items-center gap-2">
              <span className="w-8 h-1 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"></span>
              {t.footer.contactUs}
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-4 group">
                <div className="w-10 h-10 bg-secondary-800 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary-500 transition-colors">
                  <FaMapMarkerAlt className="text-primary-500 group-hover:text-white transition-colors" />
                </div>
                <span className="text-gray-400 pt-2">{t.contact.addressText}</span>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-10 h-10 bg-secondary-800 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary-500 transition-colors">
                  <FaPhone className="text-primary-500 group-hover:text-white transition-colors" />
                </div>
                <a href="tel:+9647713863214" className="text-gray-400 hover:text-primary-500 transition-colors" dir="ltr">
                  +964 771 386 3214
                </a>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-10 h-10 bg-secondary-800 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary-500 transition-colors">
                  <FaEnvelope className="text-primary-500 group-hover:text-white transition-colors" />
                </div>
                <a href="mailto:admin@nine-soft.com" className="text-gray-400 hover:text-primary-500 transition-colors">
                  admin@nine-soft.com
                </a>
              </li>
              <li className="flex items-center gap-4 group">
                <div className="w-10 h-10 bg-secondary-800 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-green-500 transition-colors">
                  <FaWhatsapp className="text-green-500 group-hover:text-white transition-colors" />
                </div>
                <a href="https://wa.me/9647713863214" className="text-gray-400 hover:text-green-500 transition-colors">
                  واتساب للتواصل السريع
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Newsletter */}
      <div className="border-t border-secondary-800">
        <div className="container mx-auto px-4 py-10">
          <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="text-center lg:text-right">
              <h4 className="text-xl font-bold mb-2 flex items-center gap-2 justify-center lg:justify-start">
                <HiSparkles className="text-primary-500" />
                اشترك في نشرتنا البريدية
              </h4>
              <p className="text-gray-400">احصل على آخر الأخبار والعروض الحصرية</p>
            </div>
            <form className="flex gap-3 w-full lg:w-auto">
              <input
                type="email"
                placeholder="بريدك الإلكتروني"
                className="flex-1 lg:w-80 px-6 py-4 rounded-xl bg-secondary-800 border-2 border-secondary-700 text-white placeholder-gray-500 focus:outline-none focus:border-primary-500 transition-colors"
              />
              <button 
                type="submit" 
                className="bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 text-white font-semibold py-4 px-8 rounded-xl transition-all duration-300 shadow-lg shadow-primary-500/30 hover:shadow-xl whitespace-nowrap"
              >
                اشترك الآن
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="border-t border-secondary-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-gray-400 text-sm">
            <p className="flex items-center gap-2">
              © {currentYear} NineSoft. {t.footer.copyright}.
              <FaHeart className="text-primary-500 text-xs" />
            </p>
            <div className="flex gap-6">
              <Link href="/privacy" className="hover:text-primary-500 transition-colors">
                {language === 'ar' ? 'سياسة الخصوصية' : 'Privacy Policy'}
              </Link>
              <Link href="/terms" className="hover:text-primary-500 transition-colors">
                {language === 'ar' ? 'الشروط والأحكام' : 'Terms & Conditions'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
