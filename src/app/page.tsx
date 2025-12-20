'use client'

import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { FaCode, FaMobileAlt, FaPalette, FaRocket, FaChartLine, FaHeadset, FaArrowLeft, FaStar, FaUsers, FaProjectDiagram, FaAward, FaPlay, FaCheckCircle, FaQuoteRight } from 'react-icons/fa'
import { HiSparkles, HiLightningBolt, HiCube } from 'react-icons/hi'

// مواقع ثابتة للجسيمات لتجنب hydration mismatch
const particlePositions = [
  { top: 5, left: 10 }, { top: 15, left: 85 }, { top: 25, left: 30 },
  { top: 35, left: 70 }, { top: 45, left: 20 }, { top: 55, left: 90 },
  { top: 65, left: 40 }, { top: 75, left: 60 }, { top: 85, left: 15 },
  { top: 95, left: 75 }, { top: 10, left: 50 }, { top: 20, left: 5 },
  { top: 30, left: 95 }, { top: 40, left: 45 }, { top: 50, left: 80 },
  { top: 60, left: 25 }, { top: 70, left: 55 }, { top: 80, left: 35 },
  { top: 90, left: 65 }, { top: 8, left: 42 }
]

// Hero Section Component
const HeroSection = () => {
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 hero-pattern">
        <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-primary-500/20 rounded-full blur-[100px] animate-pulse"></div>
        <div className="absolute bottom-20 left-20 w-[600px] h-[600px] bg-primary-600/15 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-primary-500/5 rounded-full blur-[150px]"></div>
      </div>

      {/* Floating Particles - تظهر فقط بعد التحميل */}
      {mounted && (
        <div className="absolute inset-0 overflow-hidden">
          {particlePositions.map((pos, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-primary-500/30 rounded-full"
              style={{
                top: `${pos.top}%`,
                left: `${pos.left}%`,
              }}
              animate={{
                y: [0, -30, 0],
                opacity: [0.3, 0.8, 0.3],
              }}
              transition={{
                duration: 3 + (i % 3),
                repeat: Infinity,
                delay: i * 0.2,
              }}
            />
          ))}
        </div>
      )}

      {/* Grid Pattern */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDF6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-40"></div>

      <div className="container mx-auto px-4 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center lg:text-right"
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r from-primary-500/20 to-primary-600/20 border border-primary-500/30 text-primary-400 rounded-full text-sm font-medium mb-8 backdrop-blur-sm"
            >
              <HiSparkles className="text-lg animate-pulse" />
              <span>شريك تجارتك التقني المتكامل</span>
            </motion.div>
            
            <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-8 leading-tight">
              تمكن من إدارة
              <span className="block mt-2 gradient-text text-glow">حساباتك أونلاين</span>
              <span className="block mt-2 text-3xl md:text-4xl lg:text-5xl text-gray-300">بكل سهولة</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-400 mb-10 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              شركة NineSoft عراقية تأسست عام 2010، نوفر مجموعة من البرامج المحاسبية وتصميم برامج حسب الطلب وتصميم المواقع والمتاجر الالكترونية.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-12">
              <Link href="/contact" className="btn-primary flex items-center justify-center gap-3 text-lg">
                <span>ابدأ الآن</span>
                <FaArrowLeft className="text-sm" />
              </Link>
              <Link href="/store" className="btn-outline flex items-center justify-center gap-3 text-lg">
                <FaPlay className="text-sm" />
                <span>تصفح منتجاتنا</span>
              </Link>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-8">
              {[
                { value: '+5000', label: 'تاجر تجزئة', icon: FaUsers },
                { value: '+75', label: 'موقع إلكتروني', icon: HiCube },
                { value: '+15', label: 'سنة خبرة', icon: FaAward },
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 + index * 0.1 }}
                  className="text-center group"
                >
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-primary-500/10 border border-primary-500/20 mb-3 group-hover:bg-primary-500/20 transition-colors">
                    <stat.icon className="text-primary-500 text-lg" />
                  </div>
                  <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
                  <div className="text-gray-500 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full max-w-lg mx-auto">
              {/* Main Logo Circle */}
              <div className="relative w-96 h-96 mx-auto">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-0 rounded-full border-2 border-dashed border-primary-500/20"
                />
                <motion.div
                  animate={{ rotate: -360 }}
                  transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                  className="absolute inset-8 rounded-full border border-primary-500/30"
                />
                <div className="absolute inset-12 bg-gradient-to-br from-primary-400 via-primary-500 to-primary-600 rounded-full orange-glow-intense animate-pulse-glow"></div>
                <div className="absolute inset-16 bg-gradient-to-br from-primary-500 to-primary-700 rounded-full flex items-center justify-center">
                  <div className="text-center">
                    <span className="text-9xl font-bold text-white drop-shadow-2xl">9</span>
                    <div className="text-white font-bold text-3xl -mt-4 tracking-wider">
                      NINE<span className="text-primary-200">SOFT</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Elements */}
              <motion.div
                animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute -top-4 right-10 bg-white/95 backdrop-blur-xl p-5 rounded-2xl shadow-2xl border border-gray-100"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-primary-600 rounded-xl flex items-center justify-center">
                    <FaCode className="text-white text-xl" />
                  </div>
                  <div>
                    <div className="font-bold text-secondary-800">+150</div>
                    <div className="text-xs text-gray-500">مشروع مكتمل</div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
                transition={{ duration: 5, repeat: Infinity }}
                className="absolute top-1/3 -left-12 bg-white/95 backdrop-blur-xl p-5 rounded-2xl shadow-2xl border border-gray-100"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center">
                    <FaCheckCircle className="text-white text-xl" />
                  </div>
                  <div>
                    <div className="font-bold text-secondary-800">99%</div>
                    <div className="text-xs text-gray-500">رضا العملاء</div>
                  </div>
                </div>
              </motion.div>
              
              <motion.div
                animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity }}
                className="absolute bottom-16 -right-8 bg-white/95 backdrop-blur-xl p-5 rounded-2xl shadow-2xl border border-gray-100"
              >
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                    <HiLightningBolt className="text-white text-xl" />
                  </div>
                  <div>
                    <div className="font-bold text-secondary-800">24/7</div>
                    <div className="text-xs text-gray-500">دعم فني</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 12, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2"
      >
        <div className="w-7 h-12 border-2 border-white/20 rounded-full flex justify-center backdrop-blur-sm">
          <motion.div
            animate={{ y: [0, 12, 0], opacity: [1, 0.3, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="w-1.5 h-3 bg-gradient-to-b from-primary-400 to-primary-600 rounded-full mt-2"
          />
        </div>
      </motion.div>
    </section>
  )
}

// Services Section Component
const ServicesSection = () => {
  const services = [
    {
      icon: FaCode,
      title: 'الأنظمة المحاسبية',
      description: 'نظام حساباتي ERP لإدارة المحلات والشركات متعددة الفروع مع لوحة تحكم متقدمة.',
      features: ['نظام حساباتي ERP', 'إدارة المخزون', 'التقارير المالية'],
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: FaMobileAlt,
      title: 'تطبيقات الجوال',
      description: 'نطور تطبيقات ذكية لنظامي iOS و Android مثل تطبيق المندوبين وتطبيق المبيعات.',
      features: ['تطبيق المندوبين', 'تطبيق المبيعات', 'تطبيقات خاصة'],
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: FaPalette,
      title: 'المواقع والمتاجر',
      description: 'تصميم وإنشاء المواقع الإلكترونية والمتاجر الاحترافية بأسعار مناسبة.',
      features: ['مواقع شركات', 'متاجر إلكترونية', 'دومين وهوستنق'],
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: FaChartLine,
      title: 'نظام المطاعم',
      description: 'نظام ERP متكامل لإدارة المطاعم والكافيهات مع نقاط البيع.',
      features: ['إدارة المطاعم', 'نقاط البيع POS', 'إدارة الطلبات'],
      color: 'from-green-500 to-emerald-500',
    },
    {
      icon: FaRocket,
      title: 'الأجهزة والكاشيرات',
      description: 'نوفر أجهزة نقاط البيع والكاشيرات والطابعات بأفضل الأسعار.',
      features: ['كاشيرات', 'طابعات', 'باركود سكانر'],
      color: 'from-amber-500 to-yellow-500',
    },
    {
      icon: FaHeadset,
      title: 'الدعم الفني',
      description: 'فريق دعم فني متخصص متاح للمساعدة وحل المشاكل التقنية.',
      features: ['دعم فني', 'تدريب', 'صيانة'],
      color: 'from-teal-500 to-cyan-500',
    },
  ]

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <span className="section-badge">
            <HiSparkles className="text-lg" />
            خدماتنا المتميزة
          </span>
          <h2 className="section-title">ماذا نقدم لك؟</h2>
          <p className="section-subtitle">
            نقدم مجموعة متكاملة من الخدمات التقنية والبرمجية التي تلبي جميع احتياجاتك
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="card card-hover-lift h-full relative overflow-hidden">
                {/* Gradient Background on Hover */}
                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-5 transition-opacity duration-500`}></div>
                
                <div className={`w-16 h-16 bg-gradient-to-br ${service.color} rounded-2xl flex items-center justify-center mb-6 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <service.icon className="text-2xl text-white" />
                </div>
                
                <h3 className="text-xl font-bold text-secondary-800 mb-3 group-hover:text-primary-600 transition-colors">{service.title}</h3>
                <p className="text-secondary-500 mb-6 leading-relaxed">{service.description}</p>
                
                <ul className="space-y-3">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-3 text-sm text-secondary-600">
                      <span className={`w-6 h-6 bg-gradient-to-br ${service.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                        <FaCheckCircle className="text-white text-xs" />
                      </span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-16"
        >
          <Link href="/services" className="btn-primary inline-flex items-center gap-3 text-lg">
            استكشف جميع الخدمات
            <FaArrowLeft />
          </Link>
        </motion.div>
      </div>
    </section>
  )
}

// About Section Component
const AboutSection = () => {
  const features = [
    { icon: FaUsers, title: 'فريق متخصص', desc: 'مطورون ومصممون محترفون', color: 'from-blue-500 to-cyan-500' },
    { icon: FaProjectDiagram, title: 'منهجية متقدمة', desc: 'نتبع أحدث معايير التطوير', color: 'from-purple-500 to-pink-500' },
    { icon: FaAward, title: 'جودة عالية', desc: 'نلتزم بأعلى معايير الجودة', color: 'from-amber-500 to-orange-500' },
    { icon: FaStar, title: 'تميز وإبداع', desc: 'حلول مبتكرة ومميزة', color: 'from-green-500 to-emerald-500' },
  ]

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Mesh */}
      <div className="absolute inset-0 mesh-gradient opacity-50"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="relative">
              {/* Main Image Container */}
              <div className="relative">
                <div className="w-full h-[450px] bg-gradient-to-br from-primary-400 via-primary-500 to-primary-600 rounded-[2.5rem] orange-glow"></div>
                
                {/* Decorative Elements */}
                <div className="absolute -top-6 -right-6 w-32 h-32 bg-primary-200 rounded-3xl -z-10"></div>
                <div className="absolute -bottom-6 -left-6 w-40 h-40 border-4 border-primary-200 rounded-3xl -z-10"></div>
              </div>
              
              {/* Stats Card */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="absolute -bottom-8 -right-8 bg-white p-8 rounded-3xl shadow-2xl border border-gray-100"
              >
                <div className="text-center">
                  <div className="text-5xl font-bold gradient-text mb-2">+15</div>
                  <div className="text-secondary-600 font-medium">سنة خبرة</div>
                </div>
              </motion.div>
              
              {/* Rating Card */}
              <motion.div
                initial={{ opacity: 0, y: -30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="absolute top-8 -left-8 bg-white p-6 rounded-2xl shadow-2xl border border-gray-100"
              >
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 bg-gradient-to-br from-yellow-400 to-amber-500 rounded-2xl flex items-center justify-center shadow-lg">
                    <FaStar className="text-white text-xl" />
                  </div>
                  <div>
                    <div className="font-bold text-secondary-800 text-lg">تقييم العملاء</div>
                    <div className="flex items-center gap-1">
                      {[...Array(5)].map((_, i) => (
                        <FaStar key={i} className="text-yellow-400 text-sm" />
                      ))}
                      <span className="text-primary-500 font-bold mr-2">4.9</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="section-badge">
              <FaUsers className="text-lg" />
              من نحن
            </span>
            <h2 className="text-4xl lg:text-5xl font-bold text-secondary-800 mb-6 leading-tight">
              NineSoft - شريكك في
              <span className="block gradient-text mt-2">النجاح الرقمي</span>
            </h2>
            <p className="text-lg text-secondary-500 leading-relaxed mb-6">
              نحن فريق من المحترفين المتخصصين في تطوير البرمجيات والحلول التقنية. نؤمن بأن التكنولوجيا يجب أن تكون سهلة الاستخدام وفعالة.
            </p>
            <p className="text-lg text-secondary-500 leading-relaxed mb-10">
              منذ تأسيسنا عام 2010، أنجزنا خدمة أكثر من <span className="text-primary-500 font-bold">5000 تاجر</span> في جميع محافظات العراق، ونفخر بثقة عملائنا المستمرة بنا.
            </p>

            {/* Features Grid */}
            <div className="grid grid-cols-2 gap-5 mb-10">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="flex items-center gap-4 p-5 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-xl transition-all duration-300 border border-transparent hover:border-gray-100 group"
                >
                  <div className={`w-12 h-12 bg-gradient-to-br ${feature.color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                    <feature.icon className="text-white" />
                  </div>
                  <div>
                    <div className="font-bold text-secondary-800">{feature.title}</div>
                    <div className="text-sm text-secondary-500">{feature.desc}</div>
                  </div>
                </motion.div>
              ))}
            </div>

            <Link href="/about" className="btn-primary inline-flex items-center gap-3 text-lg">
              اعرف المزيد عنا
              <FaArrowLeft />
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

// Testimonials Section
const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'أحمد الحسيني',
      role: 'صاحب سوبر ماركت',
      content: 'نظام حساباتي ساعدني في إدارة محلي بشكل أفضل. التقارير واضحة والدعم الفني ممتاز. أنصح به كل تاجر.',
      rating: 5,
      image: 'أ',
    },
    {
      name: 'محمد العبيدي',
      role: 'صاحب مطعم',
      content: 'نظام المطاعم سهل جداً ويوفر وقت كبير. الفريق متعاون ومحترف. شكراً NineSoft.',
      rating: 5,
      image: 'م',
    },
    {
      name: 'علي الكناني',
      role: 'صاحب شركة',
      content: 'تم تصميم موقعنا الإلكتروني باحترافية عالية وفي وقت قياسي. نتائج رائعة وعملاء أكثر.',
      rating: 5,
      image: 'ع',
    },
  ]

  return (
    <section className="py-24 bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-[100px]"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-primary-500/10 rounded-full blur-[100px]"></div>
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="section-badge-dark">
            <FaQuoteRight className="text-lg" />
            آراء العملاء
          </span>
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">ماذا يقول عملاؤنا</h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            نفخر بثقة عملائنا الكرام ونسعى دائماً لتقديم أفضل الخدمات
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group"
            >
              <div className="card-dark h-full relative overflow-hidden">
                {/* Quote Icon */}
                <div className="absolute top-6 left-6 w-12 h-12 bg-primary-500/20 rounded-2xl flex items-center justify-center">
                  <FaQuoteRight className="text-primary-500" />
                </div>
                
                {/* Rating */}
                <div className="flex gap-1 mb-6 pt-2">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <FaStar key={i} className="text-yellow-400 text-lg" />
                  ))}
                </div>
                
                <p className="text-gray-300 mb-8 leading-relaxed text-lg">{testimonial.content}</p>
                
                <div className="flex items-center gap-4 pt-6 border-t border-secondary-700">
                  <div className="w-14 h-14 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg">
                    <span className="text-white font-bold text-xl">{testimonial.image}</span>
                  </div>
                  <div>
                    <div className="font-bold text-white text-lg">{testimonial.name}</div>
                    <div className="text-gray-400">{testimonial.role}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

// CTA Section
const CTASection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background Gradient */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-500 via-primary-600 to-primary-500"></div>
      
      {/* Pattern Overlay */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzR2MkgyNHYtMmgxMnpNMzYgMjR2MkgyNHYtMmgxMnoiLz48L2c+PC9nPjwvc3ZnPg==')]"></div>
      </div>
      
      {/* Floating Elements */}
      <motion.div
        animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
        transition={{ duration: 6, repeat: Infinity }}
        className="absolute top-10 right-20 w-24 h-24 bg-white/10 rounded-3xl blur-sm"
      ></motion.div>
      <motion.div
        animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
        transition={{ duration: 8, repeat: Infinity }}
        className="absolute bottom-10 left-20 w-32 h-32 bg-white/10 rounded-full blur-sm"
      ></motion.div>
      
      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-4xl mx-auto"
        >
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center mx-auto mb-8 backdrop-blur-sm"
          >
            <HiLightningBolt className="text-4xl text-white" />
          </motion.div>
          
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">جاهز لبدء مشروعك؟</h2>
          <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10 leading-relaxed">
            تواصل معنا اليوم واحصل على استشارة مجانية. فريقنا مستعد لمساعدتك في تحويل فكرتك إلى واقع.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-5 justify-center">
            <Link 
              href="/contact" 
              className="bg-white text-primary-600 font-bold py-4 px-10 rounded-2xl hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 text-lg"
            >
              احصل على عرض سعر
            </Link>
            <Link 
              href="tel:+9647713863214" 
              className="border-2 border-white text-white font-bold py-4 px-10 rounded-2xl hover:bg-white hover:text-primary-600 transition-all duration-300 text-lg"
            >
              اتصل بنا الآن
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

// قسم كن وكيلنا
const PartnerSection = () => {
  return (
    <section className="py-8 px-4 mb-8">
      <div className="container mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-br from-blue-600 via-blue-500 to-blue-600 rounded-3xl overflow-hidden min-h-[400px]"
        >
          {/* خريطة العالم */}
          <div className="absolute inset-0">
            <svg 
              viewBox="0 0 1200 500" 
              className="w-full h-full opacity-40"
              preserveAspectRatio="xMidYMid slice"
            >
              {/* أمريكا الشمالية */}
              <path
                d="M150,120 Q180,100 220,110 T280,100 T320,120 Q340,140 330,170 T300,200 Q260,220 220,210 T160,190 Q140,160 150,120Z"
                fill="rgba(30,58,138,0.8)"
              />
              {/* أمريكا الجنوبية */}
              <path
                d="M220,240 Q250,230 270,250 T280,300 T260,360 Q240,390 220,380 T200,340 T210,280 Q215,250 220,240Z"
                fill="rgba(30,58,138,0.8)"
              />
              {/* أوروبا */}
              <path
                d="M480,100 Q520,90 560,100 T620,110 Q640,130 630,150 T600,170 Q560,180 520,170 T480,140 Q470,120 480,100Z"
                fill="rgba(30,58,138,0.8)"
              />
              {/* أفريقيا */}
              <path
                d="M500,180 Q540,170 580,185 T620,230 T610,300 Q590,360 550,370 T490,340 T470,280 Q465,220 500,180Z"
                fill="rgba(30,58,138,0.8)"
              />
              {/* آسيا */}
              <path
                d="M650,80 Q720,60 800,70 T900,90 T980,120 Q1020,150 1000,190 T940,230 Q880,250 800,240 T680,200 Q640,160 650,80Z"
                fill="rgba(30,58,138,0.8)"
              />
              {/* الشرق الأوسط - مميز */}
              <path
                d="M620,150 Q660,140 700,155 T720,200 Q710,230 680,240 T620,230 Q600,200 620,150Z"
                fill="rgba(37,99,235,0.9)"
                className="animate-pulse"
              />
              {/* أستراليا */}
              <path
                d="M900,300 Q950,290 1000,310 T1040,360 Q1030,400 980,410 T900,390 Q870,360 900,300Z"
                fill="rgba(30,58,138,0.8)"
              />
              
              {/* نقاط المدن/الوكلاء */}
              <g className="animate-pulse">
                {/* العراق - النقطة الرئيسية */}
                <circle cx="660" cy="180" r="12" fill="#f97316">
                  <animate attributeName="r" values="10;14;10" dur="2s" repeatCount="indefinite"/>
                </circle>
                <circle cx="660" cy="180" r="20" fill="none" stroke="#f97316" strokeWidth="2" opacity="0.5">
                  <animate attributeName="r" values="15;30;15" dur="2s" repeatCount="indefinite"/>
                  <animate attributeName="opacity" values="0.5;0;0.5" dur="2s" repeatCount="indefinite"/>
                </circle>
              </g>
              
              {/* نقاط الوكلاء المحتملين */}
              <circle cx="200" cy="150" r="5" fill="rgba(255,255,255,0.6)"/>
              <circle cx="240" cy="300" r="4" fill="rgba(255,255,255,0.5)"/>
              <circle cx="520" cy="130" r="5" fill="rgba(255,255,255,0.6)"/>
              <circle cx="540" cy="280" r="4" fill="rgba(255,255,255,0.5)"/>
              <circle cx="750" cy="120" r="5" fill="rgba(255,255,255,0.6)"/>
              <circle cx="850" cy="150" r="4" fill="rgba(255,255,255,0.5)"/>
              <circle cx="950" cy="350" r="5" fill="rgba(255,255,255,0.6)"/>
              <circle cx="700" cy="200" r="6" fill="rgba(251,146,60,0.8)"/>
              <circle cx="620" cy="190" r="5" fill="rgba(251,146,60,0.7)"/>
              
              {/* خطوط الاتصال */}
              <g stroke="rgba(255,255,255,0.2)" strokeWidth="1" fill="none">
                <path d="M660,180 Q500,150 520,130">
                  <animate attributeName="stroke-opacity" values="0.1;0.4;0.1" dur="3s" repeatCount="indefinite"/>
                </path>
                <path d="M660,180 Q600,250 540,280">
                  <animate attributeName="stroke-opacity" values="0.1;0.4;0.1" dur="3.5s" repeatCount="indefinite"/>
                </path>
                <path d="M660,180 Q750,160 850,150">
                  <animate attributeName="stroke-opacity" values="0.1;0.4;0.1" dur="2.5s" repeatCount="indefinite"/>
                </path>
                <path d="M660,180 Q400,200 200,150">
                  <animate attributeName="stroke-opacity" values="0.1;0.4;0.1" dur="4s" repeatCount="indefinite"/>
                </path>
              </g>
            </svg>
          </div>
          
          {/* تأثير التوهج */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-400/20 rounded-full blur-[100px]"></div>
          
          {/* المحتوى */}
          <div className="relative z-10 py-20 px-8 text-center">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 leading-tight"
            >
              كن وكيل شركة NineSoft
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-3xl md:text-4xl font-bold text-white/90 mb-10"
            >
              أينما كنت
            </motion.p>
            
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              <Link
                href="/agent-request"
                className="inline-flex items-center gap-3 bg-white text-blue-600 font-bold py-4 px-12 rounded-full hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 text-lg group"
              >
                <span>طلب وكالة</span>
                <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </div>
          
          {/* عناصر زخرفية متحركة */}
          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute top-10 left-10 w-3 h-3 bg-white/40 rounded-full"
          />
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute top-20 right-20 w-2 h-2 bg-primary-400/60 rounded-full"
          />
          <motion.div 
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity }}
            className="absolute bottom-20 left-1/4 w-4 h-4 bg-white/30 rounded-full"
          />
          <motion.div 
            animate={{ y: [0, 12, 0] }}
            transition={{ duration: 3.5, repeat: Infinity }}
            className="absolute bottom-10 right-1/3 w-3 h-3 bg-primary-300/50 rounded-full"
          />
        </motion.div>
      </div>
    </section>
  )
}

// Main Home Page
export default function Home() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <TestimonialsSection />
      <CTASection />
      <PartnerSection />
    </>
  )
}
