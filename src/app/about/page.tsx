'use client'

import { motion } from 'framer-motion'
import Link from 'next/link'
import { FaUsers, FaRocket, FaAward, FaStar, FaLightbulb, FaSync, FaFeather, FaChartLine, FaArrowRight, FaEye, FaTrophy, FaStore, FaCheckCircle, FaGlobe } from 'react-icons/fa'
import { HiSparkles, HiOfficeBuilding } from 'react-icons/hi'
import { useLanguage } from '@/lib/LanguageContext'

export default function AboutPage() {
  const { t } = useLanguage()
  
  const values = [
    { 
      icon: FaLightbulb, 
      title: t.about.innovation, 
      desc: t.about.innovationDesc,
      color: 'from-yellow-500 to-orange-500',
      bgColor: 'bg-yellow-100'
    },
    { 
      icon: FaSync, 
      title: t.about.developmentValue, 
      desc: t.about.developmentDesc,
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-100'
    },
    { 
      icon: FaFeather, 
      title: t.about.smoothness, 
      desc: t.about.smoothnessDesc,
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-100'
    },
  ]

  const milestones = [
    { year: '2010', title: t.about.companyFounded, desc: t.about.foundedDesc, icon: FaRocket },
    { year: '2015', title: t.about.servicesExpansion, desc: t.about.expansionDesc, icon: FaChartLine },
    { year: '2020', title: t.about.continuousGrowth, desc: t.about.growthDesc, icon: FaUsers },
    { year: '2025', title: t.about.merchants5000, desc: t.about.merchants5000Desc, icon: FaTrophy },
  ]

  return (
    <main className="pt-24">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 py-24 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 hero-pattern">
          <div className="absolute top-20 right-20 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-20 left-20 w-[500px] h-[500px] bg-primary-500/10 rounded-full blur-[100px]"></div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-1/4 right-10 w-20 h-20 bg-primary-500/20 rounded-2xl rotate-12 animate-float"></div>
        <div className="absolute bottom-1/4 left-10 w-16 h-16 bg-primary-500/20 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <span className="section-badge-dark">
              <HiOfficeBuilding className="text-lg" />
              {t.about.title}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8">
              {t.about.weAre} <span className="gradient-text text-glow">NineSoft</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 leading-relaxed mb-10">
              {t.about.heroDesc}
            </p>
            
            {/* Quick Stats */}
            <div className="flex flex-wrap justify-center gap-6 mt-12">
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-8 py-4">
                <div className="text-3xl font-bold text-primary-400">+5000</div>
                <div className="text-gray-400">{t.about.retailMerchants}</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-8 py-4">
                <div className="text-3xl font-bold text-primary-400">+15</div>
                <div className="text-gray-400">{t.about.yearsExperience}</div>
              </div>
              <div className="bg-white/5 backdrop-blur-sm border border-white/10 rounded-2xl px-8 py-4">
                <div className="text-3xl font-bold text-primary-400">18</div>
                <div className="text-gray-400">{t.about.provinces}</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 mesh-gradient opacity-30"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="section-badge">
                <FaRocket className="text-sm" />
                {t.about.theBeginning}
              </span>
              <h2 className="text-4xl md:text-5xl font-bold text-secondary-800 mb-8">
                {t.about.successJourney}
                <span className="gradient-text"> 2010</span>
              </h2>
              <p className="text-lg text-secondary-600 leading-relaxed mb-6">
                {t.about.storyPart1}
              </p>
              <p className="text-lg text-secondary-600 leading-relaxed mb-8">
                {t.about.storyPart2} <span className="text-primary-500 font-bold text-xl">5000 {t.about.storyPart3}</span> {t.about.storyPart4}
              </p>
              
              {/* Key Points */}
              <div className="space-y-4 mb-8">
                {[t.about.integratedPlatform, t.about.support247, t.about.continuousUpdates].map((point, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <div className="w-6 h-6 bg-gradient-to-br from-primary-500 to-primary-600 rounded-full flex items-center justify-center">
                      <FaCheckCircle className="text-white text-xs" />
                    </div>
                    <span className="text-secondary-700 font-medium">{point}</span>
                  </div>
                ))}
              </div>
              
              <div className="bg-gradient-to-r from-primary-500 to-primary-600 p-6 rounded-2xl shadow-xl shadow-primary-500/20">
                <p className="text-white font-semibold text-lg">
                  🎯 {t.about.missionStatement}
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-6">
                  <div className="bg-gradient-to-br from-primary-500 to-primary-600 rounded-[2rem] p-10 text-white shadow-2xl shadow-primary-500/30 transform hover:-translate-y-2 transition-transform duration-300">
                    <div className="text-6xl font-bold mb-3">+5000</div>
                    <div className="text-lg opacity-90">{t.about.retailMerchants}</div>
                  </div>
                  <div className="bg-white rounded-[2rem] p-10 shadow-xl border border-gray-100 transform hover:-translate-y-2 transition-transform duration-300">
                    <div className="text-6xl font-bold text-primary-500 mb-3">18</div>
                    <div className="text-secondary-600 text-lg">{t.about.iraqiProvince}</div>
                  </div>
                </div>
                <div className="space-y-6 mt-12">
                  <div className="bg-white rounded-[2rem] p-10 shadow-xl border border-gray-100 transform hover:-translate-y-2 transition-transform duration-300">
                    <div className="text-6xl font-bold text-primary-500 mb-3">+15</div>
                    <div className="text-secondary-600 text-lg">{t.about.yearsExperience}</div>
                  </div>
                  <div className="bg-gradient-to-br from-secondary-800 to-secondary-900 rounded-[2rem] p-10 text-white shadow-2xl transform hover:-translate-y-2 transition-transform duration-300">
                    <div className="text-6xl font-bold mb-3">24/7</div>
                    <div className="text-lg opacity-90">{t.hero.support}</div>
                  </div>
                </div>
              </div>
              
              {/* Decorative Element */}
              <div className="absolute -z-10 -top-10 -right-10 w-32 h-32 bg-primary-500/10 rounded-full blur-2xl"></div>
              <div className="absolute -z-10 -bottom-10 -left-10 w-32 h-32 bg-secondary-500/10 rounded-full blur-2xl"></div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Achievement Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500 via-primary-600 to-primary-500"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzR2MkgyNHYtMmgxMnpNMzYgMjR2MkgyNHYtMmgxMnoiLz48L2c+PC9nPjwvc3ZnPg==')]"></div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-10 right-10 w-24 h-24 bg-white/10 rounded-3xl rotate-12 animate-float"></div>
        <div className="absolute bottom-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <div className="w-24 h-24 bg-white/20 rounded-3xl flex items-center justify-center mx-auto mb-8 backdrop-blur-sm">
              <FaTrophy className="text-5xl text-white" />
            </div>
            <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-white/20 text-white rounded-full text-sm font-semibold mb-6 backdrop-blur-sm">
              <HiSparkles />
              {t.about.ourJourney}
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">{t.about.missionStatement}</h2>
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
              {t.about.heroDesc}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Vision Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 mesh-gradient opacity-30"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-10 items-stretch">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-primary-50 via-white to-primary-100 rounded-[2.5rem] p-12 text-center border border-primary-200 shadow-xl shadow-primary-500/10 hover:shadow-2xl hover:shadow-primary-500/20 transition-all duration-500 group"
            >
              <div className="w-28 h-28 bg-gradient-to-br from-primary-500 to-primary-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-primary-500/30 group-hover:scale-110 transition-transform duration-300">
                <FaEye className="text-5xl text-white" />
              </div>
              <h3 className="text-3xl font-bold text-secondary-800 mb-6">{t.about.vision}</h3>
              <p className="text-secondary-600 text-xl leading-relaxed">
                {t.about.visionText}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="bg-gradient-to-br from-secondary-800 via-secondary-900 to-black rounded-[2.5rem] p-12 text-center shadow-2xl hover:shadow-3xl transition-all duration-500 group"
            >
              <div className="w-28 h-28 bg-gradient-to-br from-primary-500 to-primary-600 rounded-3xl flex items-center justify-center mx-auto mb-8 shadow-xl shadow-primary-500/30 group-hover:scale-110 transition-transform duration-300">
                <FaStore className="text-5xl text-white" />
              </div>
              <h3 className="text-3xl font-bold text-white mb-6">{t.about.mission}</h3>
              <p className="text-gray-400 text-xl leading-relaxed">
                {t.about.missionText}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-24 bg-gradient-to-b from-gray-50 to-white relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="section-badge">
              <HiSparkles className="text-sm" />
              {t.about.values}
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-secondary-800 mb-6">{t.about.values}</h2>
            <p className="text-xl text-secondary-500 max-w-2xl mx-auto">
              {t.about.valuesSubtitle}
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-10">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-[2rem] p-10 text-center group hover:-translate-y-3 transition-all duration-500 shadow-xl shadow-gray-200/50 border border-gray-100"
              >
                <div className={`w-20 h-20 ${value.bgColor} rounded-3xl flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform duration-300`}>
                  <value.icon className={`text-4xl bg-gradient-to-r ${value.color} bg-clip-text text-transparent`} style={{ WebkitTextFillColor: 'transparent' }} />
                </div>
                <h3 className="text-2xl font-bold text-secondary-800 mb-4">{value.title}</h3>
                <p className="text-secondary-500 text-lg leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-24 relative">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <span className="section-badge">
              <FaChartLine className="text-sm" />
              {t.about.ourJourney}
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-secondary-800 mb-6">{t.about.milestones}</h2>
          </motion.div>

          <div className="max-w-5xl mx-auto">
            <div className="relative">
              <div className="absolute right-1/2 top-0 bottom-0 w-1 bg-gradient-to-b from-primary-500 via-primary-400 to-primary-500 rounded-full"></div>
              {milestones.map((milestone, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 }}
                  className={`flex items-center gap-10 mb-16 ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'text-left' : 'text-right'}`}>
                    <div className="bg-white rounded-[2rem] p-8 shadow-xl shadow-gray-200/50 border border-gray-100 hover:-translate-y-2 transition-all duration-300">
                      <div className="text-primary-500 font-bold text-2xl mb-3">{milestone.year}</div>
                      <h3 className="font-bold text-xl text-secondary-800 mb-3">{milestone.title}</h3>
                      <p className="text-secondary-500 text-lg">{milestone.desc}</p>
                    </div>
                  </div>
                  <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center relative z-10 shadow-lg shadow-primary-500/30">
                    <milestone.icon className="text-2xl text-white" />
                  </div>
                  <div className="flex-1"></div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Iraq Coverage Section */}
      <section className="py-24 bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 hero-pattern opacity-50">
          <div className="absolute top-20 right-20 w-96 h-96 bg-primary-500/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-primary-500/10 rounded-full blur-[100px]"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <span className="section-badge-dark">
              <FaGlobe className="text-sm" />
              {t.about.coverage}
            </span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">{t.about.allIraqProvinces} 🇮🇶</h2>
            <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-16">
              {t.about.coverageDesc}
            </p>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {t.about.cities.map((city, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white/5 backdrop-blur-sm rounded-2xl p-5 border border-white/10 hover:bg-white/10 hover:border-primary-500/50 transition-all duration-300 group"
                >
                  <span className="text-white font-semibold text-lg group-hover:text-primary-400 transition-colors">{city}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500 via-primary-600 to-primary-500"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzR2MkgyNHYtMmgxMnpNMzYgMjR2MkgyNHYtMmgxMnoiLz48L2c+PC9nPjwvc3ZnPg==')]"></div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-10 right-10 w-20 h-20 bg-white/10 rounded-2xl rotate-12 animate-float"></div>
        <div className="absolute bottom-10 left-10 w-16 h-16 bg-white/10 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        
        <div className="container mx-auto px-4 text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="max-w-3xl mx-auto"
          >
            <div className="w-20 h-20 bg-white/20 rounded-3xl flex items-center justify-center mx-auto mb-8 backdrop-blur-sm">
              <HiSparkles className="text-4xl text-white" />
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">{t.about.readyToGrow}</h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10">
              {t.about.readyToGrowDesc}
            </p>
            <Link 
              href="/contact" 
              className="inline-flex items-center gap-3 bg-white text-primary-600 font-bold py-4 px-10 rounded-2xl hover:bg-gray-100 transition-all duration-300 shadow-2xl text-lg group"
            >
              {t.about.contactNow}
              <FaArrowRight className="group-hover:translate-x-2 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
