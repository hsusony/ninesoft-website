'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FaCode, FaMobileAlt, FaPalette, FaRocket, FaChartLine, FaHeadset, FaShoppingCart, FaDatabase, FaArrowLeft, FaCheck, FaCheckCircle } from 'react-icons/fa'
import { HiSparkles, HiLightningBolt } from 'react-icons/hi'

export default function ServicesPage() {
  const services = [
    {
      id: 'accounting',
      icon: FaCode,
      title: 'الأنظمة المحاسبية',
      description: 'نوفر مجموعة من البرامج المحاسبية المتكاملة التي تساعدك على إدارة تجارتك بكل سهولة من شاشة واحدة.',
      features: [
        'نظام حساباتي ERP متعدد الفروع',
        'إدارة المخزون والمشتريات',
        'الفواتير والمبيعات',
        'التقارير المالية التفصيلية',
        'إدارة الموردين والعملاء',
      ],
      technologies: ['حساباتي ERP', 'نظام الكوزمتك', 'نظام الشركات', 'نظام المطاعم'],
      price: 'اتصل للسعر',
      color: 'from-orange-500 to-red-500',
    },
    {
      id: 'mobile',
      icon: FaMobileAlt,
      title: 'تطبيقات الجوال',
      description: 'نطور تطبيقات ذكية لنظامي iOS و Android تساعدك في إدارة أعمالك من أي مكان.',
      features: [
        'تطبيق المندوبين',
        'تطبيق حساباتي مبيعات',
        'تطبيقات خاصة حسب الطلب',
        'تطبيقات متصلة بالنظام المحاسبي',
        'دعم العمل أوفلاين',
      ],
      technologies: ['Android', 'iOS', 'React Native', 'Flutter'],
      price: 'اتصل للسعر',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      id: 'websites',
      icon: FaShoppingCart,
      title: 'المواقع والمتاجر الإلكترونية',
      description: 'تصميم وإنشاء المواقع الإلكترونية المحترفة والمتاجر بأقل وقت ممكن وبأسعار مناسبة.',
      features: [
        'مواقع شركات احترافية',
        'متاجر إلكترونية متكاملة',
        'حجز دومين باسم شركتك',
        'ربط مع خرائط جوجل',
        'تصميم متجاوب مع الجوال',
      ],
      technologies: ['React', 'Next.js', 'WordPress', 'Odoo'],
      price: 'تبدأ من 600,000 ع.د',
      color: 'from-purple-500 to-pink-500',
    },
    {
      id: 'restaurant',
      icon: FaPalette,
      title: 'نظام إدارة المطاعم',
      description: 'نظام ERP متكامل لإدارة المطاعم والكافيهات مع نقاط البيع وإدارة المخازن.',
      features: [
        'نقطة بيع سهلة الاستخدام',
        'إدارة الطاولات والحجوزات',
        'نظام المطبخ',
        'إدارة التوصيل',
        'تقارير المبيعات اليومية',
      ],
      technologies: ['POS System', 'Kitchen Display', 'Delivery Management'],
      price: 'اتصل للسعر',
      color: 'from-green-500 to-emerald-500',
    },
    {
      id: 'hardware',
      icon: FaDatabase,
      title: 'الأجهزة والكاشيرات',
      description: 'نوفر أجهزة نقاط البيع والكاشيرات والطابعات وقارئات الباركود بأفضل الأسعار.',
      features: [
        'كاشيرات HP وChallenge وPOS Bank',
        'طابعات حرارية للفواتير',
        'قارئات باركود',
        'أدراج النقود',
        'شاشات لمس',
      ],
      technologies: ['HP', 'Challenge', 'POS Bank', 'Panzer'],
      price: 'تبدأ من 350,000 ع.د',
      color: 'from-amber-500 to-yellow-500',
    },
    {
      id: 'archive',
      icon: FaChartLine,
      title: 'نظام الأرشفة الإلكترونية',
      description: 'نظام متكامل لأرشفة وإدارة المستندات إلكترونياً مع بحث متقدم وصلاحيات.',
      features: [
        'أرشفة ذكية للمستندات',
        'بحث متقدم ومرن',
        'إدارة الصلاحيات',
        'النسخ الاحتياطي التلقائي',
        'ربط المستندات بالنظام المحاسبي',
      ],
      technologies: ['Document Management', 'OCR', 'Cloud Storage'],
      price: 'اتصل للسعر',
      color: 'from-teal-500 to-cyan-500',
    },
    {
      id: 'custom',
      icon: FaRocket,
      title: 'برامج حسب الطلب',
      description: 'نصمم ونطور برامج وأنظمة خاصة حسب متطلباتك واحتياجات عملك.',
      features: [
        'تحليل المتطلبات',
        'تصميم واجهات مخصصة',
        'تطوير بأحدث التقنيات',
        'اختبار شامل',
        'دعم وصيانة',
      ],
      technologies: ['Custom Development', 'API Integration', 'Cloud Solutions'],
      price: 'حسب المشروع',
      color: 'from-indigo-500 to-purple-500',
    },
    {
      id: 'support',
      icon: FaHeadset,
      title: 'الدعم الفني والتدريب',
      description: 'فريق دعم فني متخصص متاح للمساعدة والتدريب على استخدام الأنظمة.',
      features: [
        'دعم فني مستمر',
        'تدريب على الأنظمة',
        'صيانة دورية',
        'تحديثات مجانية',
        'استشارات تقنية',
      ],
      technologies: ['Remote Support', 'On-site Training', 'Documentation'],
      price: 'مجاني مع الأنظمة',
      color: 'from-rose-500 to-pink-500',
    },
  ]

  const process = [
    { step: 1, title: 'الاستشارة', desc: 'نفهم احتياجاتك وأهدافك' },
    { step: 2, title: 'التخطيط', desc: 'نضع خطة العمل والجدول الزمني' },
    { step: 3, title: 'التصميم', desc: 'نصمم واجهات المستخدم' },
    { step: 4, title: 'التطوير', desc: 'نبني المشروع بأحدث التقنيات' },
    { step: 5, title: 'الاختبار', desc: 'نختبر الجودة والأداء' },
    { step: 6, title: 'الإطلاق', desc: 'نطلق المشروع ونقدم الدعم' },
  ]

  return (
    <main className="pt-24">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 py-24 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 hero-pattern">
          <div className="absolute top-20 right-20 w-96 h-96 bg-primary-500/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-primary-500/10 rounded-full blur-[100px]"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <span className="section-badge-dark">
              <HiSparkles className="text-lg" />
              خدماتنا
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              حلول تقنية <span className="gradient-text text-glow">شاملة ومتكاملة</span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed max-w-3xl mx-auto">
              نقدم مجموعة متكاملة من الخدمات التقنية والبرمجية التي تلبي جميع احتياجات عملك وتساعدك على النمو
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-24 relative overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 mesh-gradient opacity-30"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="space-y-24">
            {services.map((service, index) => (
              <motion.div
                key={service.id}
                id={service.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`grid lg:grid-cols-2 gap-16 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className={`w-20 h-20 bg-gradient-to-br ${service.color} rounded-3xl flex items-center justify-center mb-8 shadow-xl`}>
                    <service.icon className="text-4xl text-white" />
                  </div>
                  <h2 className="text-3xl lg:text-4xl font-bold text-secondary-800 mb-6">{service.title}</h2>
                  <p className="text-lg text-secondary-600 leading-relaxed mb-8">{service.description}</p>
                  
                  <div className="mb-8">
                    <h4 className="font-bold text-secondary-800 mb-4 flex items-center gap-2">
                      <span className={`w-8 h-1 bg-gradient-to-r ${service.color} rounded-full`}></span>
                      ما نقدمه
                    </h4>
                    <ul className="space-y-3">
                      {service.features.map((feature, i) => (
                        <li key={i} className="flex items-center gap-4 text-secondary-600">
                          <span className={`w-8 h-8 bg-gradient-to-br ${service.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                            <FaCheckCircle className="text-white text-sm" />
                          </span>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mb-8">
                    <h4 className="font-bold text-secondary-800 mb-4 flex items-center gap-2">
                      <span className={`w-8 h-1 bg-gradient-to-r ${service.color} rounded-full`}></span>
                      التقنيات
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {service.technologies.map((tech, i) => (
                        <span key={i} className="px-4 py-2 bg-gray-100 text-secondary-600 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-6">
                    <span className="text-3xl font-bold gradient-text">{service.price}</span>
                    <Link href="/contact" className="btn-primary inline-flex items-center gap-3">
                      طلب الخدمة
                      <FaArrowLeft />
                    </Link>
                  </div>
                </div>

                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <div className={`bg-gradient-to-br ${service.color} bg-opacity-10 rounded-[2.5rem] p-16 relative overflow-hidden`}>
                    {/* Decorative Elements */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                    <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
                    
                    <div className="relative aspect-square flex items-center justify-center">
                      <div className={`w-56 h-56 bg-gradient-to-br ${service.color} rounded-[2rem] flex items-center justify-center shadow-2xl transform hover:scale-105 transition-transform duration-500`}>
                        <service.icon className="text-8xl text-white" />
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="section-badge">
              <HiLightningBolt className="text-lg" />
              كيف نعمل
            </span>
            <h2 className="section-title">منهجية العمل</h2>
            <p className="section-subtitle">
              نتبع منهجية عمل احترافية تضمن تسليم مشروعك بأعلى جودة وفي الوقت المحدد
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-8">
            {process.map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center group"
              >
                <div className="relative mb-6">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 text-white rounded-2xl flex items-center justify-center mx-auto text-3xl font-bold shadow-xl shadow-primary-500/30 group-hover:scale-110 transition-transform duration-300">
                    {item.step}
                  </div>
                  {index < process.length - 1 && (
                    <div className="hidden lg:block absolute top-1/2 left-full w-full h-0.5 bg-gradient-to-r from-primary-500/50 to-transparent -translate-y-1/2"></div>
                  )}
                </div>
                <h3 className="font-bold text-secondary-800 text-lg mb-2">{item.title}</h3>
                <p className="text-secondary-500">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500 via-primary-600 to-primary-500"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzR2MkgyNHYtMmgxMnpNMzYgMjR2MkgyNHYtMmgxMnoiLz48L2c+PC9nPjwvc3ZnPg==')]"></div>
        </div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">جاهز لبدء مشروعك؟</h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10">
              تواصل معنا اليوم واحصل على استشارة مجانية وعرض سعر مخصص لمشروعك
            </p>
            <div className="flex flex-col sm:flex-row gap-5 justify-center">
              <Link 
                href="/contact" 
                className="bg-white text-primary-600 font-bold py-4 px-10 rounded-2xl hover:bg-gray-100 transition-all duration-300 shadow-2xl text-lg"
              >
                احصل على عرض سعر
              </Link>
              <Link 
                href="/portfolio" 
                className="border-2 border-white text-white font-bold py-4 px-10 rounded-2xl hover:bg-white hover:text-primary-600 transition-all duration-300 text-lg"
              >
                شاهد أعمالنا
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
