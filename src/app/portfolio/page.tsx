'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { FaExternalLinkAlt, FaGithub, FaTimes, FaArrowLeft, FaClock, FaUser, FaCode } from 'react-icons/fa'
import { HiSparkles, HiCollection } from 'react-icons/hi'
import { useLanguage } from '@/lib/LanguageContext'

const projects = [
  {
    id: 1,
    title: 'شركة الساير',
    category: 'مواقع إلكترونية',
    description: 'موقع إلكتروني احترافي لشركة الساير التجارية',
    fullDescription: 'تصميم وتطوير موقع إلكتروني متكامل لشركة الساير مع واجهة مستخدم حديثة وتصميم متجاوب مع جميع الأجهزة.',
    technologies: ['Web Design', 'Responsive', 'SEO'],
    client: 'شركة الساير',
    duration: '4 أسابيع',
    link: 'https://alsaayir.com/',
  },
  {
    id: 2,
    title: 'شركة الكندي',
    category: 'مواقع إلكترونية',
    description: 'موقع إلكتروني لشركة الكندي التجارية',
    fullDescription: 'موقع شركات احترافي مع تصميم عصري وربط مع وسائل التواصل الاجتماعي وخرائط جوجل.',
    technologies: ['Web Design', 'Google Maps', 'Social Media'],
    client: 'شركة الكندي',
    duration: '3 أسابيع',
    link: 'https://alkinde.com/',
  },
  {
    id: 3,
    title: 'مكتب الصراف',
    category: 'مواقع إلكترونية',
    description: 'موقع إلكتروني لمكتب صرافة مع خدمات متعددة',
    fullDescription: 'تصميم موقع متخصص لمكتب الصراف مع عرض الخدمات وأسعار العملات.',
    technologies: ['Web Development', 'Multi-language', 'Dynamic Content'],
    client: 'مكتب الصراف',
    duration: '5 أسابيع',
    link: 'https://alsraf.com/',
  },
  {
    id: 4,
    title: 'شركة الختام',
    category: 'مواقع إلكترونية',
    description: 'موقع شركة الختام للمقاولات والتجارة',
    fullDescription: 'موقع إلكتروني متكامل يعرض خدمات ومشاريع الشركة مع معرض صور احترافي.',
    technologies: ['Corporate Website', 'Gallery', 'Contact Form'],
    client: 'شركة الختام',
    duration: '4 أسابيع',
    link: 'https://alkhitam.com.iq/',
  },
  {
    id: 5,
    title: 'وكالة الخبر العراقي',
    category: 'مواقع إلكترونية',
    description: 'بوابة إخبارية متكاملة للأخبار العراقية',
    fullDescription: 'منصة إخبارية متكاملة مع نظام إدارة محتوى وتصنيفات أخبار متعددة وتحديث فوري.',
    technologies: ['News Portal', 'CMS', 'Real-time Updates'],
    client: 'وكالة الخبر العراقي',
    duration: '8 أسابيع',
    link: 'https://theiraqinewsagency.iq/',
  },
  {
    id: 6,
    title: 'شركة الحافظ',
    category: 'مواقع إلكترونية',
    description: 'موقع شركة الحافظ للأجهزة الكهربائية',
    fullDescription: 'متجر إلكتروني متكامل لعرض منتجات الأجهزة الكهربائية مع نظام بحث متقدم.',
    technologies: ['E-commerce', 'Product Catalog', 'Search'],
    client: 'شركة الحافظ',
    duration: '6 أسابيع',
    link: 'https://alhafidh.com/',
  },
  {
    id: 7,
    title: 'نظام HIS للمستشفيات',
    category: 'أنظمة متكاملة',
    description: 'نظام إدارة معلومات المستشفيات الحكومية',
    fullDescription: 'نظام HIS متكامل لإدارة المستشفيات يشمل إدارة المرضى والمواعيد والسجلات الطبية والصيدلية.',
    technologies: ['HIS System', 'Healthcare', 'Government'],
    client: 'المستشفيات الحكومية',
    duration: '20 أسبوع',
    link: 'https://his.ur.gov.iq/',
  },
  {
    id: 8,
    title: 'شركة قرطاج',
    category: 'مواقع إلكترونية',
    description: 'موقع شركة قرطاج للتجارة والاستيراد',
    fullDescription: 'موقع تجاري يعرض منتجات وخدمات الشركة مع كتالوج متكامل.',
    technologies: ['Corporate', 'Catalog', 'Multi-page'],
    client: 'شركة قرطاج',
    duration: '4 أسابيع',
    link: 'https://qartaj.co/',
  },
]

export default function PortfolioPage() {
  const { t } = useLanguage()
  const categories = [t.portfolio.all, t.portfolio.websitesCategory, t.portfolio.systemsCategory, t.portfolio.mobileApps]
  const [selectedCategory, setSelectedCategory] = useState(t.portfolio.all)
  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null)

  const filteredProjects = selectedCategory === t.portfolio.all
    ? projects
    : projects.filter(p => p.category === selectedCategory || 
        (selectedCategory === t.portfolio.websitesCategory && p.category === 'مواقع إلكترونية') ||
        (selectedCategory === t.portfolio.systemsCategory && p.category === 'أنظمة متكاملة') ||
        (selectedCategory === t.portfolio.mobileApps && p.category === 'تطبيقات جوال'))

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
              <HiCollection className="text-lg" />
              {t.portfolio.title}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-8">
              {t.portfolio.subtitle} <span className="gradient-text text-glow"></span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-400 leading-relaxed">
              {t.portfolio.heroDesc}
            </p>
            
            {/* Stats */}
            <div className="flex flex-wrap justify-center gap-8 mt-12">
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-400">+500</div>
                <div className="text-gray-400">{t.portfolio.completedProjects}</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-400">+200</div>
                <div className="text-gray-400">{t.portfolio.happyClients}</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-primary-400">+15</div>
                <div className="text-gray-400">{t.about.yearsExperience}</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-24 relative">
        <div className="absolute inset-0 mesh-gradient opacity-30"></div>
        
        <div className="container mx-auto px-4 relative z-10">
          {/* Filters */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-wrap justify-center gap-4 mb-16"
          >
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-xl font-semibold transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-xl shadow-primary-500/30'
                    : 'bg-white text-secondary-600 hover:bg-gray-100 shadow-lg shadow-gray-200/50 border border-gray-100'
                }`}
              >
                {category}
              </button>
            ))}
          </motion.div>

          {/* Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ delay: index * 0.05 }}
                  className="bg-white rounded-[2rem] overflow-hidden group cursor-pointer shadow-xl shadow-gray-200/50 border border-gray-100 hover:-translate-y-3 transition-all duration-500"
                  onClick={() => setSelectedProject(project)}
                >
                  <div className="relative h-56 bg-gradient-to-br from-primary-400 via-primary-500 to-primary-600 overflow-hidden">
                    <div className="absolute inset-0 mesh-gradient opacity-30"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-8xl font-bold text-white/20">{project.id}</span>
                    </div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
                      <div className="bg-white rounded-2xl px-6 py-3 font-semibold text-secondary-800 transform scale-90 group-hover:scale-100 transition-transform">
                        {t.portfolio.viewProject}
                      </div>
                    </div>
                    
                    {/* Category Badge */}
                    <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm px-4 py-2 rounded-xl">
                      <span className="text-white text-sm font-semibold">{project.category}</span>
                    </div>
                  </div>
                  
                  <div className="p-8">
                    <h3 className="text-xl font-bold text-secondary-800 mb-3 group-hover:text-primary-500 transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-secondary-500 leading-relaxed mb-6 line-clamp-2">{project.description}</p>
                    
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.slice(0, 3).map((tech, i) => (
                        <span key={i} className="px-3 py-1.5 bg-primary-50 text-primary-600 rounded-lg text-sm font-medium">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* Project Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 50 }}
              className="bg-white rounded-[2rem] max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative h-72 bg-gradient-to-br from-primary-400 via-primary-500 to-primary-600 overflow-hidden">
                <div className="absolute inset-0 mesh-gradient opacity-30"></div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-6 left-6 w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-white hover:bg-white/30 transition-all duration-300"
                >
                  <FaTimes className="text-lg" />
                </button>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-[10rem] font-bold text-white/10">{selectedProject.id}</span>
                </div>
              </div>
              
              <div className="p-10">
                <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-600 rounded-xl text-sm font-semibold mb-4">
                  <HiCollection />
                  {selectedProject.category}
                </span>
                <h2 className="text-3xl font-bold text-secondary-800 mb-6">{selectedProject.title}</h2>
                <p className="text-lg text-secondary-600 leading-relaxed mb-8">{selectedProject.fullDescription}</p>

                <div className="grid grid-cols-2 gap-6 mb-8">
                  <div className="p-6 bg-gray-50 rounded-2xl">
                    <div className="flex items-center gap-3 mb-2">
                      <FaUser className="text-primary-500" />
                      <span className="text-sm text-secondary-500">{t.portfolio.client}</span>
                    </div>
                    <p className="font-bold text-lg text-secondary-800">{selectedProject.client}</p>
                  </div>
                  <div className="p-6 bg-gray-50 rounded-2xl">
                    <div className="flex items-center gap-3 mb-2">
                      <FaClock className="text-primary-500" />
                      <span className="text-sm text-secondary-500">{t.portfolio.duration}</span>
                    </div>
                    <p className="font-bold text-lg text-secondary-800">{selectedProject.duration}</p>
                  </div>
                </div>

                <div className="mb-8">
                  <div className="flex items-center gap-3 mb-4">
                    <FaCode className="text-primary-500" />
                    <span className="text-secondary-500">{t.portfolio.technologies}</span>
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {selectedProject.technologies.map((tech, i) => (
                      <span key={i} className="px-4 py-2 bg-gradient-to-r from-primary-50 to-primary-100 text-primary-600 rounded-xl font-medium">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4">
                  <a
                    href={selectedProject.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary flex-1 flex items-center justify-center gap-3"
                  >
                    <FaExternalLinkAlt />
                    {t.portfolio.visitSite}
                  </a>
                  <Link
                    href="/contact"
                    className="flex-1 bg-secondary-100 text-secondary-800 font-semibold py-4 px-6 rounded-xl hover:bg-secondary-200 transition-colors flex items-center justify-center gap-2"
                  >
                    {t.nav.contact}
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-500 via-primary-600 to-primary-500"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzR2MkgyNHYtMmgxMnpNMzYgMjR2MkgyNHYtMmgxMnoiLz48L2c+PC9nPjwvc3ZnPg==')]"></div>
        </div>
        
        {/* Floating Elements */}
        <div className="absolute top-10 right-10 w-24 h-24 bg-white/10 rounded-3xl rotate-12 animate-float"></div>
        <div className="absolute bottom-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-float" style={{ animationDelay: '1s' }}></div>
        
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
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">{t.nav.startProject}</h2>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-10">
              {t.contact.heroDesc}
            </p>
            <Link 
              href="/contact" 
              className="inline-flex items-center gap-3 bg-white text-primary-600 font-bold py-4 px-10 rounded-2xl hover:bg-gray-100 transition-all duration-300 shadow-2xl text-lg group"
            >
              {t.common.getStarted}
              <FaArrowLeft className="group-hover:-translate-x-2 transition-transform" />
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  )
}
