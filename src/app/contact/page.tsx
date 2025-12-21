'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaWhatsapp, FaClock, FaPaperPlane, FaCheckCircle } from 'react-icons/fa'
import { HiSparkles } from 'react-icons/hi'
import { MessagesAPI } from '@/lib/dbApi'
import { useLanguage } from '@/lib/LanguageContext'

export default function ContactPage() {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    subject: '',
    message: '',
    projectType: '',
    budget: '',
  })
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    try {
      // إرسال الرسالة إلى API
      const subject = formData.projectType 
        ? `${formData.subject} - ${formData.projectType}` 
        : formData.subject
      
      await MessagesAPI.create({
        name: formData.name,
        email: formData.email,
        phone: formData.phone || t.contact.notSpecified,
        subject: subject || t.contact.newMessage,
        message: `${formData.message}${formData.budget ? '\n\n' + t.contact.expectedBudget + ': ' + formData.budget : ''}`
      })
      
      setIsSubmitted(true)
      setFormData({
        name: '',
        email: '',
        phone: '',
        subject: '',
        message: '',
        projectType: '',
        budget: '',
      })
      setTimeout(() => setIsSubmitted(false), 5000)
    } catch (error) {
      console.error('Error sending message:', error)
      alert(t.contact.errorMessage)
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const contactInfo = [
    {
      icon: FaPhone,
      title: t.contact.callUs,
      details: ['+964 771 386 3214', '+964 781 198 7844'],
      action: 'tel:+9647713863214',
      color: 'from-blue-500 to-cyan-500',
    },
    {
      icon: FaEnvelope,
      title: t.contact.emailTitle,
      details: ['admin@nine-soft.com'],
      action: 'mailto:admin@nine-soft.com',
      color: 'from-purple-500 to-pink-500',
    },
    {
      icon: FaMapMarkerAlt,
      title: t.contact.addressTitle,
      details: [t.contact.addressText],
      action: '#',
      color: 'from-orange-500 to-red-500',
    },
    {
      icon: FaClock,
      title: t.contact.workHoursTitle,
      details: [t.contact.workHoursText],
      action: '#',
      color: 'from-green-500 to-emerald-500',
    },
  ]

  return (
    <main className="pt-24 pb-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900 py-20 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 hero-pattern">
          <div className="absolute top-20 right-20 w-96 h-96 bg-primary-500/10 rounded-full blur-[100px]"></div>
          <div className="absolute bottom-20 left-20 w-96 h-96 bg-primary-500/10 rounded-full blur-[100px]"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="section-badge-dark">
              <HiSparkles className="text-lg" />
              {t.contact.title}
            </span>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              {t.contact.subtitle} <span className="gradient-text text-glow"></span>
            </h1>
            <p className="text-xl text-gray-400 leading-relaxed">
              {t.contact.heroDesc}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info Cards */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 -mt-24 relative z-10">
            {contactInfo.map((info, index) => (
              <motion.a
                key={index}
                href={info.action}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="card text-center group card-hover-lift"
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${info.color} rounded-2xl flex items-center justify-center mx-auto mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                  <info.icon className="text-2xl text-white" />
                </div>
                <h3 className="font-bold text-secondary-800 text-lg mb-3">{info.title}</h3>
                {info.details.map((detail, i) => (
                  <p key={i} className="text-secondary-500" dir="ltr">{detail}</p>
                ))}
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form & Map */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Form */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <div className="bg-white rounded-[2rem] shadow-2xl shadow-gray-200/50 p-10 border border-gray-100">
                <h2 className="text-2xl font-bold text-secondary-800 mb-2">{t.contact.send}</h2>
                <p className="text-secondary-500 mb-8">{t.contact.heroDesc}</p>

                {isSubmitted ? (
                  <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="text-center py-16"
                  >
                    <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-green-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-green-500/30">
                      <FaCheckCircle className="text-5xl text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-secondary-800 mb-3">{t.contact.successMessage}</h3>
                    <p className="text-secondary-500 text-lg"></p>
                  </motion.div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-secondary-700 font-medium mb-3">{t.contact.name} *</label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          required
                          className="input-field"
                          placeholder=""
                        />
                      </div>
                      <div>
                        <label className="block text-secondary-700 font-medium mb-3">{t.contact.email} *</label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          required
                          className="input-field"
                          placeholder="example@email.com"
                        />
                      </div>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <label className="block text-secondary-700 font-medium mb-3">{t.contact.phone}</label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          className="input-field"
                          placeholder="+964 7XX XXX XXXX"
                        />
                      </div>
                      <div>
                        <label className="block text-secondary-700 font-medium mb-3">{t.contact.projectType}</label>
                        <select
                          name="projectType"
                          value={formData.projectType}
                          onChange={handleChange}
                          className="input-field"
                        >
                          <option value="">{t.contact.selectProjectType}</option>
                          <option value="accounting">{t.contact.accountingSystem}</option>
                          <option value="website">{t.contact.websiteProject}</option>
                          <option value="mobile-app">{t.contact.mobileApp}</option>
                          <option value="ecommerce">{t.contact.websiteProject}</option>
                          <option value="restaurant">{t.services.restaurant}</option>
                          <option value="other">{t.contact.otherProject}</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-secondary-700 font-medium mb-3">{t.contact.budget}</label>
                      <select
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="input-field"
                      >
                        <option value="">{t.contact.selectBudget}</option>
                        <option value="less-500">{t.contact.budgetLess500}</option>
                        <option value="500-1000">{t.contact.budget500to1000}</option>
                        <option value="1000-2000">{t.contact.budget1000to2000}</option>
                        <option value="2000-5000">{t.contact.budget2000to5000}</option>
                        <option value="more-5000">{t.contact.budgetMore5000}</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-secondary-700 font-medium mb-3">{t.contact.message} *</label>
                      <textarea
                        name="message"
                        value={formData.message}
                        onChange={handleChange}
                        required
                        rows={5}
                        className="input-field resize-none"
                        placeholder=""
                      ></textarea>
                    </div>

                    <button type="submit" className="w-full btn-primary flex items-center justify-center gap-3 text-lg py-4">
                      <FaPaperPlane />
                      {isLoading ? t.contact.sending : t.contact.send}
                    </button>
                  </form>
                )}
              </div>
            </motion.div>

            {/* Map & Quick Contact */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              {/* Map */}
              <div className="bg-white rounded-[2rem] shadow-2xl shadow-gray-200/50 overflow-hidden h-80 border border-gray-100">
                <div className="w-full h-full bg-gradient-to-br from-primary-100 via-primary-50 to-primary-100 flex items-center justify-center relative">
                  <div className="absolute inset-0 mesh-gradient opacity-50"></div>
                  <div className="text-center relative z-10">
                    <div className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-primary-500/30">
                      <FaMapMarkerAlt className="text-4xl text-white" />
                    </div>
                    <p className="text-secondary-800 font-bold text-xl">{t.contact.addressText}</p>
                    <p className="text-secondary-500"></p>
                  </div>
                </div>
              </div>

              {/* WhatsApp CTA */}
              <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-[2rem] p-10 text-white relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl"></div>
                <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/5 rounded-full blur-3xl"></div>
                
                <div className="relative z-10">
                  <div className="flex items-center gap-5 mb-6">
                    <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                      <FaWhatsapp className="text-4xl" />
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold">{t.contact.contactViaWhatsapp}</h3>
                      <p className="text-white/80">{t.contact.whatsappDesc}</p>
                    </div>
                  </div>
                  <p className="text-white/90 mb-8 text-lg leading-relaxed">
                    {t.contact.heroDesc}
                  </p>
                  <a
                    href="https://wa.me/9647713863214"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block bg-white text-green-600 font-bold py-4 px-10 rounded-2xl hover:bg-gray-100 transition-all duration-300 shadow-xl text-lg"
                  >
                    {t.contact.startChat}
                  </a>
                </div>
              </div>

              {/* FAQ Quick */}
              <div className="bg-white rounded-[2rem] shadow-2xl shadow-gray-200/50 p-10 border border-gray-100">
                <h3 className="text-xl font-bold text-secondary-800 mb-6 flex items-center gap-2">
                  <span className="w-8 h-1 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full"></span>
                  {t.contact.orContactUs}
                </h3>
                <div className="space-y-5">
                  <div className="border-b border-gray-100 pb-5">
                    <h4 className="font-bold text-secondary-700 mb-2">{t.contact.callUs}</h4>
                    <p className="text-secondary-500" dir="ltr">+964 771 386 3214</p>
                  </div>
                  <div className="border-b border-gray-100 pb-5">
                    <h4 className="font-bold text-secondary-700 mb-2">{t.contact.emailTitle}</h4>
                    <p className="text-secondary-500" dir="ltr">admin@nine-soft.com</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-secondary-700 mb-2">{t.contact.workHoursTitle}</h4>
                    <p className="text-secondary-500">{t.contact.workHoursText}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </main>
  )
}
