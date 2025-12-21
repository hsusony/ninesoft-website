'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FaArrowRight, FaArrowLeft, FaCheck, FaStar, FaQuoteRight } from 'react-icons/fa'
import { 
  HiSparkles, 
  HiLightningBolt, 
  HiCube, 
  HiChartBar, 
  HiDeviceMobile, 
  HiShoppingCart, 
  HiServer, 
  HiSupport, 
  HiDocumentText,
  HiCog,
  HiGlobeAlt,
  HiDatabase,
  HiClipboardCheck,
  HiPresentationChartLine,
  HiCode,
  HiDesktopComputer,
  HiCash,
  HiUserGroup,
  HiShieldCheck,
  HiClock,
  HiBadgeCheck
} from 'react-icons/hi'
import { 
  BsCalculatorFill, 
  BsPhoneFill, 
  BsShopWindow, 
  BsCupHotFill, 
  BsPrinterFill, 
  BsArchiveFill, 
  BsGearFill, 
  BsHeadsetVr,
  BsLightningChargeFill,
  BsRocketTakeoffFill,
  BsCheckCircleFill,
  BsStarFill,
  BsGraphUpArrow,
  BsShieldFillCheck
} from 'react-icons/bs'
import { useLanguage } from '@/lib/LanguageContext'

export default function ServicesPage() {
  const { t, language } = useLanguage()
  
  const services = [
    {
      id: 'accounting',
      icon: BsCalculatorFill,
      bgIcon: HiChartBar,
      title: t.services.accounting,
      description: t.services.accountingDesc,
      features: t.services.accountingFeatures,
      technologies: t.services.accountingTech,
      price: t.services.callForPrice,
      gradient: 'from-orange-500 via-orange-600 to-red-500',
      lightGradient: 'from-orange-50 to-red-50',
      iconBg: 'bg-gradient-to-br from-orange-400 to-red-500',
      stats: { clients: '2000+', rating: '4.9' },
    },
    {
      id: 'mobile',
      icon: BsPhoneFill,
      bgIcon: HiDeviceMobile,
      title: t.services.mobile,
      description: t.services.mobileDesc,
      features: t.services.mobileFeatures,
      technologies: ['Android', 'iOS', 'React Native', 'Flutter'],
      price: t.services.callForPrice,
      gradient: 'from-blue-500 via-blue-600 to-cyan-500',
      lightGradient: 'from-blue-50 to-cyan-50',
      iconBg: 'bg-gradient-to-br from-blue-400 to-cyan-500',
      stats: { clients: '500+', rating: '4.8' },
    },
    {
      id: 'websites',
      icon: BsShopWindow,
      bgIcon: HiShoppingCart,
      title: t.services.websites,
      description: t.services.websitesDesc,
      features: t.services.websiteFeatures,
      technologies: ['React', 'Next.js', 'WordPress', 'Odoo'],
      price: `${t.services.startFrom} 600,000 IQD`,
      gradient: 'from-purple-500 via-purple-600 to-pink-500',
      lightGradient: 'from-purple-50 to-pink-50',
      iconBg: 'bg-gradient-to-br from-purple-400 to-pink-500',
      stats: { clients: '300+', rating: '4.9' },
    },
    {
      id: 'restaurant',
      icon: BsCupHotFill,
      bgIcon: HiCube,
      title: t.services.restaurant,
      description: t.services.restaurantDesc,
      features: t.services.restaurantFeatures,
      technologies: ['POS System', 'Kitchen Display', 'Delivery Management'],
      price: t.services.callForPrice,
      gradient: 'from-green-500 via-green-600 to-emerald-500',
      lightGradient: 'from-green-50 to-emerald-50',
      iconBg: 'bg-gradient-to-br from-green-400 to-emerald-500',
      stats: { clients: '800+', rating: '4.9' },
    },
    {
      id: 'hardware',
      icon: BsPrinterFill,
      bgIcon: HiServer,
      title: t.services.hardware,
      description: t.services.hardwareDesc,
      features: t.services.hardwareFeatures,
      technologies: ['HP', 'Challenge', 'POS Bank', 'Panzer'],
      price: `${t.services.startFrom} 350,000 IQD`,
      gradient: 'from-amber-500 via-amber-600 to-yellow-500',
      lightGradient: 'from-amber-50 to-yellow-50',
      iconBg: 'bg-gradient-to-br from-amber-400 to-yellow-500',
      stats: { clients: '1500+', rating: '4.7' },
    },
    {
      id: 'archive',
      icon: BsArchiveFill,
      bgIcon: HiDocumentText,
      title: t.services.archive,
      description: t.services.archiveDesc,
      features: t.services.archiveFeatures,
      technologies: ['Document Management', 'OCR', 'Cloud Storage'],
      price: t.services.callForPrice,
      gradient: 'from-teal-500 via-teal-600 to-cyan-500',
      lightGradient: 'from-teal-50 to-cyan-50',
      iconBg: 'bg-gradient-to-br from-teal-400 to-cyan-500',
      stats: { clients: '200+', rating: '4.8' },
    },
    {
      id: 'custom',
      icon: BsGearFill,
      bgIcon: HiCog,
      title: t.services.custom,
      description: t.services.customDesc,
      features: t.services.customFeatures,
      technologies: ['Custom Development', 'API Integration', 'Cloud Solutions'],
      price: t.services.perProject,
      gradient: 'from-indigo-500 via-indigo-600 to-purple-500',
      lightGradient: 'from-indigo-50 to-purple-50',
      iconBg: 'bg-gradient-to-br from-indigo-400 to-purple-500',
      stats: { clients: '150+', rating: '5.0' },
    },
    {
      id: 'support',
      icon: BsHeadsetVr,
      bgIcon: HiSupport,
      title: t.services.supportService,
      description: t.services.supportDesc,
      features: t.services.supportFeatures,
      technologies: ['Remote Support', 'On-site Training', 'Documentation'],
      price: t.services.freeWithSystems,
      gradient: 'from-rose-500 via-rose-600 to-pink-500',
      lightGradient: 'from-rose-50 to-pink-50',
      iconBg: 'bg-gradient-to-br from-rose-400 to-pink-500',
      stats: { clients: '5000+', rating: '4.9' },
    },
  ]

  const process = [
    { step: 1, title: t.services.consultation, desc: t.services.consultationDesc, icon: HiUserGroup },
    { step: 2, title: t.services.planning, desc: t.services.planningDesc, icon: HiClipboardCheck },
    { step: 3, title: t.services.design, desc: t.services.designDesc, icon: HiPresentationChartLine },
    { step: 4, title: t.services.development, desc: t.services.developmentDesc, icon: HiCode },
    { step: 5, title: t.services.testing, desc: t.services.testingDesc, icon: HiShieldCheck },
    { step: 6, title: t.services.launch, desc: t.services.launchDesc, icon: BsRocketTakeoffFill },
  ]

  const whyUs = [
    { icon: HiClock, title: language === 'en' ? '24/7 Support' : language === 'ku' ? 'پشتیوانی ٢٤/٧' : 'دعم على مدار الساعة', desc: language === 'en' ? 'Round the clock technical support' : language === 'ku' ? 'پشتیوانی تەکنیکی بە شێوەی بەردەوام' : 'دعم فني على مدار الساعة' },
    { icon: HiBadgeCheck, title: language === 'en' ? 'Certified Team' : language === 'ku' ? 'تیمی پسپۆڕ' : 'فريق معتمد', desc: language === 'en' ? 'Experienced certified developers' : language === 'ku' ? 'گەشەپێدەرانی پسپۆڕ و بڕوانامەدار' : 'مطورين ذوي خبرة ومعتمدين' },
    { icon: BsShieldFillCheck, title: language === 'en' ? 'Secure Systems' : language === 'ku' ? 'سیستەمی پارێزراو' : 'أنظمة آمنة', desc: language === 'en' ? 'High security standards' : language === 'ku' ? 'ستانداردی پاراستنی بەرز' : 'معايير أمان عالية' },
    { icon: BsGraphUpArrow, title: language === 'en' ? 'Scalable Solutions' : language === 'ku' ? 'چارەسەری فراوان' : 'حلول قابلة للتوسع', desc: language === 'en' ? 'Grow with your business' : language === 'ku' ? 'لەگەڵ بازرگانیەکەت گەورە دەبێت' : 'تنمو مع نمو أعمالك' },
  ]

  return (
    <main className="pt-24">
      {/* Hero Section - Enhanced */}
      <section className="relative min-h-[70vh] flex items-center bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0">
          <div className="absolute top-0 left-0 w-full h-full bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cGF0dGVybiBpZD0iZ3JpZCIgd2lkdGg9IjQwIiBoZWlnaHQ9IjQwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48cGF0aCBkPSJNIDQwIDAgTCAwIDAgMCA0MCIgZmlsbD0ibm9uZSIgc3Ryb2tlPSJyZ2JhKDI1NSwyNTUsMjU1LDAuMDMpIiBzdHJva2Utd2lkdGg9IjEiLz48L3BhdHRlcm4+PC9kZWZzPjxyZWN0IHdpZHRoPSIxMDAlIiBoZWlnaHQ9IjEwMCUiIGZpbGw9InVybCgjZ3JpZCkiLz48L3N2Zz4=')] opacity-50"></div>
          <motion.div 
            animate={{ scale: [1, 1.2, 1], opacity: [0.1, 0.2, 0.1] }}
            transition={{ duration: 8, repeat: Infinity }}
            className="absolute top-20 right-20 w-[600px] h-[600px] bg-primary-500/20 rounded-full blur-[120px]"
          />
          <motion.div 
            animate={{ scale: [1.2, 1, 1.2], opacity: [0.15, 0.1, 0.15] }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute bottom-0 left-0 w-[800px] h-[800px] bg-blue-500/10 rounded-full blur-[150px]"
          />
        </div>

        {/* Floating Icons */}
        <div className="absolute inset-0 overflow-hidden">
          {[HiChartBar, HiDeviceMobile, HiShoppingCart, HiCube, HiServer, HiCode].map((Icon, i) => (
            <motion.div
              key={i}
              className="absolute text-white/5"
              style={{
                top: `${15 + (i * 15)}%`,
                left: `${5 + (i * 15)}%`,
              }}
              animate={{
                y: [0, -20, 0],
                rotate: [0, 10, 0],
              }}
              transition={{
                duration: 4 + i,
                repeat: Infinity,
                delay: i * 0.5,
              }}
            >
              <Icon className="text-6xl md:text-8xl" />
            </motion.div>
          ))}
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center max-w-5xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.2, type: 'spring' }}
              className="inline-flex items-center gap-3 px-6 py-3 bg-gradient-to-r from-primary-500/20 to-primary-600/20 border border-primary-500/30 rounded-full mb-8 backdrop-blur-sm"
            >
              <BsLightningChargeFill className="text-primary-400 text-xl animate-pulse" />
              <span className="text-primary-300 font-medium">{t.services.title}</span>
              <BsLightningChargeFill className="text-primary-400 text-xl animate-pulse" />
            </motion.div>
            
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-8 leading-tight">
              {t.services.subtitle}
              <span className="block mt-4 bg-gradient-to-r from-primary-400 via-primary-500 to-primary-400 bg-clip-text text-transparent">
                {language === 'en' ? 'Professional Solutions' : language === 'ku' ? 'چارەسەری پیشەیی' : 'حلول احترافية'}
              </span>
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-300 leading-relaxed max-w-3xl mx-auto mb-12">
              {t.about.heroDesc}
            </p>

            <div className="flex flex-wrap justify-center gap-6">
              <Link 
                href="/contact" 
                className="group relative px-8 py-4 bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl font-bold text-white text-lg shadow-2xl shadow-primary-500/30 overflow-hidden"
              >
                <span className="relative z-10 flex items-center gap-3">
                  {t.common.freeConsultation}
                  {language === 'ar' ? <FaArrowLeft className="group-hover:-translate-x-2 transition-transform" /> : <FaArrowRight className="group-hover:translate-x-2 transition-transform" />}
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-700 opacity-0 group-hover:opacity-100 transition-opacity" />
              </Link>
              <Link 
                href="/portfolio" 
                className="px-8 py-4 border-2 border-white/30 rounded-2xl font-bold text-white text-lg hover:bg-white/10 transition-all backdrop-blur-sm"
              >
                {t.nav.portfolio}
              </Link>
            </div>
          </motion.div>

          {/* Stats Row */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-wrap justify-center gap-8 md:gap-16 mt-20"
          >
            {[
              { value: '5000+', label: language === 'en' ? 'Clients' : language === 'ku' ? 'کڕیار' : 'عميل' },
              { value: '15+', label: language === 'en' ? 'Years Experience' : language === 'ku' ? 'ساڵ ئەزموون' : 'سنة خبرة' },
              { value: '8+', label: language === 'en' ? 'Services' : language === 'ku' ? 'خزمەتگوزاری' : 'خدمة' },
              { value: '18', label: language === 'en' ? 'Provinces' : language === 'ku' ? 'پارێزگا' : 'محافظة' },
            ].map((stat, i) => (
              <div key={i} className="text-center">
                <div className="text-4xl md:text-5xl font-bold text-white mb-2">{stat.value}</div>
                <div className="text-gray-400">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Bottom Wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L60 110C120 100 240 80 360 70C480 60 600 60 720 65C840 70 960 80 1080 85C1200 90 1320 90 1380 90L1440 90V120H1380C1320 120 1200 120 1080 120C960 120 840 120 720 120C600 120 480 120 360 120C240 120 120 120 60 120H0Z" fill="white"/>
          </svg>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8">
            {whyUs.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center group"
              >
                <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-primary-50 to-primary-100 rounded-3xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-lg shadow-primary-500/10">
                  <item.icon className="text-4xl text-primary-500" />
                </div>
                <h3 className="text-xl font-bold text-secondary-800 mb-3">{item.title}</h3>
                <p className="text-secondary-500">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Services Grid - Enhanced Cards */}
      <section className="py-24 bg-gradient-to-b from-white via-gray-50 to-white relative overflow-hidden">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/5 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="section-badge">
              <HiCube className="text-lg" />
              {language === 'en' ? 'Our Services' : language === 'ku' ? 'خزمەتگوزارییەکانمان' : 'خدماتنا'}
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-secondary-800 mb-6">
              {language === 'en' ? 'Comprehensive Solutions' : language === 'ku' ? 'چارەسەری تەواو' : 'حلول متكاملة'}
            </h2>
            <p className="text-xl text-secondary-500 max-w-3xl mx-auto">
              {language === 'en' ? 'We offer a wide range of professional services to meet all your business needs' : language === 'ku' ? 'کۆمەڵێک خزمەتگوزاری پیشەیی پێشکەش دەکەین بۆ دابینکردنی هەموو پێداویستییەکانی بازرگانیەکەت' : 'نقدم مجموعة واسعة من الخدمات الاحترافية لتلبية جميع احتياجات عملك'}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group"
              >
                <div className={`relative h-full bg-gradient-to-br ${service.lightGradient} rounded-3xl p-8 border border-gray-100 hover:border-transparent hover:shadow-2xl transition-all duration-500 overflow-hidden`}>
                  {/* Background Icon */}
                  <div className="absolute -top-10 -right-10 opacity-5 group-hover:opacity-10 transition-opacity">
                    <service.bgIcon className="text-[180px]" />
                  </div>
                  
                  {/* Content */}
                  <div className="relative z-10">
                    {/* Icon */}
                    <div className={`w-16 h-16 ${service.iconBg} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <service.icon className="text-3xl text-white" />
                    </div>
                    
                    {/* Title & Description */}
                    <h3 className="text-xl font-bold text-secondary-800 mb-3 group-hover:text-primary-600 transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-secondary-500 mb-6 line-clamp-3">
                      {service.description}
                    </p>
                    
                    {/* Stats */}
                    <div className="flex items-center gap-4 mb-6">
                      <div className="flex items-center gap-1">
                        <HiUserGroup className="text-primary-500" />
                        <span className="text-sm font-medium text-secondary-600">{service.stats.clients}</span>
                      </div>
                      <div className="flex items-center gap-1">
                        <BsStarFill className="text-yellow-400" />
                        <span className="text-sm font-medium text-secondary-600">{service.stats.rating}</span>
                      </div>
                    </div>
                    
                    {/* Features Preview */}
                    <div className="space-y-2 mb-6">
                      {service.features.slice(0, 3).map((feature, i) => (
                        <div key={i} className="flex items-center gap-2 text-sm text-secondary-600">
                          <BsCheckCircleFill className="text-green-500 flex-shrink-0" />
                          <span className="truncate">{feature}</span>
                        </div>
                      ))}
                    </div>
                    
                    {/* Price & CTA */}
                    <div className="pt-4 border-t border-gray-200">
                      <div className={`text-lg font-bold bg-gradient-to-r ${service.gradient} bg-clip-text text-transparent mb-4`}>
                        {service.price}
                      </div>
                      <Link 
                        href="/contact" 
                        className={`flex items-center justify-center gap-2 w-full py-3 bg-gradient-to-r ${service.gradient} text-white rounded-xl font-semibold opacity-90 hover:opacity-100 transition-opacity`}
                      >
                        {t.services.requestService}
                        {language === 'ar' ? <FaArrowLeft className="text-sm" /> : <FaArrowRight className="text-sm" />}
                      </Link>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section - Enhanced Timeline */}
      <section className="py-24 bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500/10 rounded-full blur-[100px]"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="inline-flex items-center gap-2 px-5 py-2 bg-white/10 border border-white/20 rounded-full text-white text-sm font-medium mb-6 backdrop-blur-sm">
              <HiLightningBolt className="text-primary-400" />
              {t.services.howWeWork}
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              {language === 'en' ? 'Our Work Process' : language === 'ku' ? 'پڕۆسەی کارەکانمان' : 'آلية العمل'}
            </h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto">
              {t.services.workSteps}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="relative group"
              >
                <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-3xl p-8 hover:bg-white/10 transition-all duration-300">
                  {/* Step Number */}
                  <div className="absolute -top-4 -right-4 w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-primary-500/30">
                    {item.step}
                  </div>
                  
                  {/* Icon */}
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-500/20 to-primary-600/20 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                    <item.icon className="text-3xl text-primary-400" />
                  </div>
                  
                  <h3 className="text-xl font-bold text-white mb-3">{item.title}</h3>
                  <p className="text-gray-400">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section - Enhanced */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500 via-primary-600 to-primary-500"></div>
        
        {/* Animated Background Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <motion.div
            animate={{ x: [0, 100, 0], y: [0, -50, 0] }}
            transition={{ duration: 20, repeat: Infinity }}
            className="absolute top-0 left-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"
          />
          <motion.div
            animate={{ x: [0, -100, 0], y: [0, 50, 0] }}
            transition={{ duration: 15, repeat: Infinity }}
            className="absolute bottom-0 right-0 w-96 h-96 bg-white/10 rounded-full blur-3xl"
          />
        </div>

        {/* Pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzR2MkgyNHYtMmgxMnpNMzYgMjR2MkgyNHYtMmgxMnoiLz48L2c+PC9nPjwvc3ZnPg==')]"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true }}
              className="w-24 h-24 bg-white/20 rounded-3xl flex items-center justify-center mx-auto mb-8 backdrop-blur-sm"
            >
              <BsRocketTakeoffFill className="text-5xl text-white" />
            </motion.div>
            
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              {language === 'en' ? 'Ready to Transform Your Business?' : language === 'ku' ? 'ئامادەیت بۆ گۆڕینی بازرگانیەکەت؟' : 'مستعد لتحويل أعمالك؟'}
            </h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10">
              {t.contact.heroDesc}
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <Link 
                href="/contact" 
                className="group bg-white text-primary-600 font-bold py-5 px-12 rounded-2xl hover:bg-gray-100 transition-all duration-300 shadow-2xl text-lg inline-flex items-center justify-center gap-3"
              >
                {t.common.freeConsultation}
                {language === 'ar' ? <FaArrowLeft className="group-hover:-translate-x-2 transition-transform" /> : <FaArrowRight className="group-hover:translate-x-2 transition-transform" />}
              </Link>
              <Link 
                href="tel:+9647713863214" 
                className="border-2 border-white text-white font-bold py-5 px-12 rounded-2xl hover:bg-white hover:text-primary-600 transition-all duration-300 text-lg"
              >
                {language === 'en' ? 'Call Us Now' : language === 'ku' ? 'ئێستا پەیوەندیمان پێوە بکە' : 'اتصل بنا الآن'}
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
