'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Link from 'next/link'
import { 
  FaShoppingCart, FaStar, FaSearch, FaFilter, FaTh, FaList, 
  FaCheckCircle, FaTimes, FaArrowLeft, FaArrowRight, FaEye,
  FaHeart, FaShareAlt, FaBox, FaHeadset, FaCreditCard, FaTruck,
  FaDesktop, FaMobileAlt, FaCloud, FaDatabase, FaCogs, FaChartLine
} from 'react-icons/fa'
import { HiSparkles, HiLightningBolt, HiShieldCheck, HiCube } from 'react-icons/hi'
import { OrdersAPI, Product, ProductsAPI } from '@/lib/dbApi'
import { useLanguage } from '@/lib/LanguageContext'

// Category icons mapping by key
const categoryIconsMap: { [key: string]: any } = {
  'all': HiCube,
  'integratedSystems': FaDesktop,
  'mobileApps': FaMobileAlt,
  'websites': FaCloud,
  'desktopSoftware': FaDatabase,
  'erpSystems': FaCogs,
  'analytics': FaChartLine,
}

// Category colors mapping by key
const categoryColorsMap: { [key: string]: string } = {
  'all': 'from-gray-500 to-gray-600',
  'integratedSystems': 'from-blue-500 to-blue-600',
  'mobileApps': 'from-green-500 to-green-600',
  'websites': 'from-purple-500 to-purple-600',
  'desktopSoftware': 'from-orange-500 to-orange-600',
  'erpSystems': 'from-red-500 to-red-600',
  'analytics': 'from-cyan-500 to-cyan-600',
}

// مكون النافذة المنبثقة للعرض السريع
const QuickViewModal = ({ 
  product, 
  isOpen, 
  onClose, 
  onOrder 
}: { 
  product: Product | null
  isOpen: boolean
  onClose: () => void
  onOrder: (product: Product) => void
}) => {
  if (!isOpen || !product) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 50 }}
          transition={{ type: "spring", damping: 25 }}
          className="bg-gradient-to-br from-secondary-800 to-secondary-900 rounded-3xl max-w-4xl w-full overflow-hidden shadow-2xl border border-white/10"
          onClick={e => e.stopPropagation()}
        >
          <div className="grid md:grid-cols-2">
            {/* الصورة */}
            <div className="relative h-64 md:h-full min-h-[400px] bg-gradient-to-br from-primary-500/20 to-primary-600/10 flex items-center justify-center">
              <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4wMyI+PHBhdGggZD0iTTM2IDM0djItSDI0di0yaDEyek0zNiAyNHYySDI0di0yaDF6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-50"></div>
              <motion.div
                animate={{ 
                  y: [0, -10, 0],
                  rotate: [0, 5, 0, -5, 0]
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="text-8xl"
              >
                <div className="w-32 h-32 bg-gradient-to-br from-primary-500 to-primary-600 rounded-3xl flex items-center justify-center shadow-2xl">
                  <FaBox className="text-5xl text-white" />
                </div>
              </motion.div>
              
              {product.badge && (
                <span className="absolute top-4 right-4 px-4 py-2 bg-gradient-to-r from-primary-500 to-primary-600 text-white text-sm font-bold rounded-full shadow-lg">
                  {product.badge}
                </span>
              )}
              
              <button
                onClick={onClose}
                className="absolute top-4 left-4 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
              >
                <FaTimes />
              </button>
            </div>
            
            {/* المحتوى */}
            <div className="p-8">
              <div className="flex items-center gap-2 mb-4">
                <span className="px-3 py-1 bg-primary-500/20 text-primary-400 text-sm rounded-full">
                  {product.category}
                </span>
              </div>
              
              <h2 className="text-2xl md:text-3xl font-bold text-white mb-4">{product.name}</h2>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-600'}
                    />
                  ))}
                </div>
                <span className="text-gray-400">({product.reviews} تقييم)</span>
              </div>
              
              <p className="text-gray-400 mb-8 leading-relaxed text-lg">
                {product.description}
              </p>
              
              <div className="flex items-center justify-between mb-8">
                <div>
                  <span className="text-sm text-gray-500">السعر</span>
                  <div className="text-3xl font-bold gradient-text">
                    {product.price.toLocaleString()} د.ع
                  </div>
                </div>
              </div>
              
              <div className="flex gap-4">
                <button
                  onClick={() => onOrder(product)}
                  className="flex-1 btn-primary flex items-center justify-center gap-3 py-4 text-lg"
                >
                  <FaShoppingCart />
                  <span>اطلب الآن</span>
                </button>
                <button className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center text-white hover:bg-primary-500/30 transition-colors">
                  <FaHeart />
                </button>
                <button className="w-14 h-14 bg-white/10 backdrop-blur-sm rounded-2xl flex items-center justify-center text-white hover:bg-primary-500/30 transition-colors">
                  <FaShareAlt />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

// مكون نافذة الطلب
const OrderModal = ({ 
  product, 
  isOpen, 
  onClose 
}: { 
  product: Product | null
  isOpen: boolean
  onClose: () => void
}) => {
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    notes: ''
  })
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!product || isSubmitting) return
    setIsSubmitting(true)
    setError('')

    try {
      await OrdersAPI.create({
        customerName: formData.name,
        customerEmail: formData.email,
        customerPhone: formData.phone,
        items: [{ productId: product.id, quantity: 1 }],
        notes: [formData.company && `الشركة: ${formData.company}`, formData.notes].filter(Boolean).join('\n')
      })
    } catch (error) {
      console.error('Error sending order:', error)
      setError('تعذر إرسال الطلب. حاول مرة أخرى أو اتصل بنا.')
      setIsSubmitting(false)
      return
    }

    setIsSubmitting(false)
    setIsSuccess(true)
    setTimeout(() => {
      onClose()
      setStep(1)
      setIsSuccess(false)
      setFormData({ name: '', email: '', phone: '', company: '', notes: '' })
    }, 2000)
  }

  if (!isOpen || !product) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 bg-black/70 backdrop-blur-md z-50 flex items-center justify-center p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 50 }}
          transition={{ type: "spring", damping: 25 }}
          className="bg-gradient-to-br from-secondary-800 to-secondary-900 rounded-3xl max-w-lg w-full overflow-hidden shadow-2xl border border-white/10"
          onClick={e => e.stopPropagation()}
        >
          {/* Header */}
          <div className="relative p-6 bg-gradient-to-r from-primary-500/20 to-primary-600/10 border-b border-white/10">
            <button
              onClick={onClose}
              className="absolute top-4 left-4 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-white/20 transition-colors"
            >
              <FaTimes />
            </button>
            
            <div className="text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl mb-4 shadow-lg">
                <FaShoppingCart className="text-2xl text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white">طلب المنتج</h2>
              <p className="text-gray-400 mt-2">{product.name}</p>
            </div>
            
            {/* Progress Steps */}
            <div className="flex items-center justify-center gap-4 mt-6">
              {[1, 2].map((s) => (
                <div key={s} className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                    step >= s 
                      ? 'bg-primary-500 text-white' 
                      : 'bg-white/10 text-gray-400'
                  }`}>
                    {isSuccess && s === 2 ? <FaCheckCircle /> : s}
                  </div>
                  {s < 2 && (
                    <div className={`w-12 h-1 rounded transition-all ${
                      step > s ? 'bg-primary-500' : 'bg-white/10'
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>
          
          {/* Content */}
          <div className="p-6">
            <AnimatePresence mode="wait">
              {isSuccess ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="text-center py-8"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", delay: 0.2 }}
                    className="inline-flex items-center justify-center w-20 h-20 bg-green-500/20 rounded-full mb-4"
                  >
                    <FaCheckCircle className="text-4xl text-green-500" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-white mb-2">تم إرسال طلبك بنجاح!</h3>
                  <p className="text-gray-400">سنتواصل معك قريباً</p>
                </motion.div>
              ) : step === 1 ? (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                >
                  {/* Product Summary */}
                  <div className="bg-white/5 rounded-2xl p-4 mb-6 border border-white/10">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-primary-500/20 to-primary-600/20 rounded-xl flex items-center justify-center">
                        <FaBox className="text-2xl text-primary-500" />
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-white">{product.name}</h4>
                        <p className="text-sm text-gray-400">{product.category}</p>
                      </div>
                      <div className="text-left">
                        <div className="text-xl font-bold gradient-text">
                          {product.price.toLocaleString()}
                        </div>
                        <span className="text-sm text-gray-500">د.ع</span>
                      </div>
                    </div>
                  </div>
                  
                  {/* Form Fields */}
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">الاسم الكامل *</label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={e => setFormData({...formData, name: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                        placeholder="أدخل اسمك الكامل"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">رقم الهاتف *</label>
                      <input
                        type="tel"
                        required
                        value={formData.phone}
                        onChange={e => setFormData({...formData, phone: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                        placeholder="07xxxxxxxxx"
                        dir="ltr"
                      />
                    </div>
                  </div>
                  
                  <button
                    onClick={() => {
                      if (formData.name && formData.phone) setStep(2)
                    }}
                    disabled={!formData.name || !formData.phone}
                    className="w-full btn-primary mt-6 py-4 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <span>التالي</span>
                    <FaArrowLeft />
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="step2"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  onSubmit={handleSubmit}
                >
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">البريد الإلكتروني</label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={e => setFormData({...formData, email: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                        placeholder="example@email.com"
                        dir="ltr"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">اسم الشركة (اختياري)</label>
                      <input
                        type="text"
                        value={formData.company}
                        onChange={e => setFormData({...formData, company: e.target.value})}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
                        placeholder="اسم شركتك"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-gray-400 mb-2">ملاحظات إضافية</label>
                      <textarea
                        value={formData.notes}
                        onChange={e => setFormData({...formData, notes: e.target.value})}
                        rows={3}
                        className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all resize-none"
                        placeholder="أي متطلبات خاصة؟"
                      />
                    </div>
                  </div>

                  {error && (
                    <p role="alert" className="mt-4 text-sm text-red-400">{error}</p>
                  )}
                  
                  <div className="flex gap-4 mt-6">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="flex-1 bg-white/10 text-white py-4 rounded-xl font-bold hover:bg-white/20 transition-all flex items-center justify-center gap-2"
                    >
                      <FaArrowRight />
                      <span>السابق</span>
                    </button>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="flex-1 btn-primary py-4 flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                      {isSubmitting ? (
                        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                      ) : (
                        <>
                          <FaCheckCircle />
                          <span>تأكيد الطلب</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  )
}

// مكون بطاقة المنتج المتميزة
const ProductCard = ({ 
  product, 
  viewMode,
  onQuickView,
  onOrder 
}: { 
  product: Product
  viewMode: 'grid' | 'list'
  onQuickView: (product: Product) => void
  onOrder: (product: Product) => void
}) => {
  const [isHovered, setIsHovered] = useState(false)

  if (viewMode === 'list') {
    return (
      <motion.div
        layout
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -20 }}
        whileHover={{ y: -5 }}
        className="bg-secondary-800 rounded-2xl border border-secondary-700 overflow-hidden group hover:border-primary-500/50 transition-all duration-300"
      >
        <div className="flex flex-col md:flex-row">
          {/* الصورة */}
          <div className="relative w-full md:w-64 h-48 md:h-auto bg-secondary-700/50 flex items-center justify-center flex-shrink-0">
            <motion.div
              animate={{ y: [0, -5, 0] }}
              transition={{ duration: 3, repeat: Infinity }}
              className="w-20 h-20 bg-gradient-to-br from-primary-500 to-primary-600 rounded-2xl flex items-center justify-center shadow-lg shadow-primary-500/30"
            >
              <FaBox className="text-3xl text-white" />
            </motion.div>
            
            {product.badge && (
              <span className="absolute top-3 right-3 px-3 py-1 bg-gradient-to-r from-primary-500 to-primary-600 text-white text-xs font-bold rounded-full">
                {product.badge}
              </span>
            )}
          </div>
          
          {/* المحتوى */}
          <div className="flex-1 p-6">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="flex-1">
                <span className="inline-block px-3 py-1 bg-primary-500/10 text-primary-400 text-sm rounded-full mb-3">
                  {product.category}
                </span>
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-primary-400 transition-colors">
                  {product.name}
                </h3>
                <p className="text-gray-400 mb-4 line-clamp-2">{product.description}</p>
                
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-1">
                    {[...Array(5)].map((_, i) => (
                      <FaStar
                        key={i}
                        className={`text-sm ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-600'}`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-gray-500">({product.reviews})</span>
                </div>
              </div>
              
              <div className="text-left">
                <div className="text-2xl font-bold gradient-text mb-4">
                  {product.price.toLocaleString()} <span className="text-sm text-gray-500">د.ع</span>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => onQuickView(product)}
                    className="w-10 h-10 bg-secondary-700 rounded-xl flex items-center justify-center text-white hover:bg-primary-500/30 transition-colors"
                  >
                    <FaEye />
                  </button>
                  <button
                    onClick={() => onOrder(product)}
                    className="btn-primary px-6 py-2 flex items-center gap-2"
                  >
                    <FaShoppingCart />
                    <span>اطلب</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      whileHover={{ y: -10 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      className="relative bg-secondary-800 rounded-3xl border border-secondary-700 overflow-hidden group hover:border-primary-500/50 transition-all duration-500"
    >
      {/* الصورة */}
      <div className="relative h-48 bg-secondary-700/50 flex items-center justify-center overflow-hidden">
        
        <motion.div
          animate={{ 
            y: isHovered ? -5 : 0,
            scale: isHovered ? 1.1 : 1,
            rotate: isHovered ? 5 : 0
          }}
          transition={{ duration: 0.3 }}
          className="relative z-10"
        >
          <div className="w-24 h-24 bg-gradient-to-br from-primary-500 to-primary-600 rounded-3xl flex items-center justify-center shadow-xl shadow-primary-500/30 group-hover:shadow-2xl group-hover:shadow-primary-500/40 transition-shadow">
            <FaBox className="text-4xl text-white" />
          </div>
        </motion.div>
        
        {/* شارة */}
        {product.badge && (
          <motion.span
            initial={{ x: 50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            className="absolute top-4 right-4 px-4 py-1.5 bg-gradient-to-r from-primary-500 to-primary-600 text-white text-sm font-bold rounded-full shadow-lg"
          >
            {product.badge}
          </motion.span>
        )}
        
        {/* أزرار العرض السريع */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 20 }}
          className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2"
        >
          <button
            onClick={() => onQuickView(product)}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-secondary-900 hover:bg-primary-500 hover:text-white transition-colors shadow-lg"
          >
            <FaEye />
          </button>
          <button className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-secondary-900 hover:bg-primary-500 hover:text-white transition-colors shadow-lg">
            <FaHeart />
          </button>
        </motion.div>
      </div>
      
      {/* المحتوى */}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-3">
          <span className="px-3 py-1 bg-primary-500/20 text-primary-400 text-xs font-medium rounded-full">
            {product.category}
          </span>
        </div>
        
        <h3 className="text-lg font-bold text-white mb-2 group-hover:text-primary-400 transition-colors line-clamp-1">
          {product.name}
        </h3>
        
        <p className="text-gray-400 text-sm mb-4 line-clamp-2 min-h-[40px]">
          {product.description}
        </p>
        
        {/* التقييم */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <FaStar
                key={i}
                className={`text-xs ${i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-secondary-600'}`}
              />
            ))}
          </div>
          <span className="text-xs text-gray-400">({product.reviews} تقييم)</span>
        </div>
        
        {/* السعر والزر */}
        <div className="flex items-center justify-between pt-4 border-t border-secondary-700">
          <div>
            <span className="text-xs text-gray-500">السعر</span>
            <div className="text-xl font-bold gradient-text">
              {product.price.toLocaleString()}
              <span className="text-sm text-gray-500 mr-1">د.ع</span>
            </div>
          </div>
          
          <button
            onClick={() => onOrder(product)}
            className="btn-primary px-5 py-2.5 flex items-center gap-2 text-sm"
          >
            <FaShoppingCart className="text-sm" />
            <span>اطلب</span>
          </button>
        </div>
      </div>
    </motion.div>
  )
}

// Main Store Page
export default function StorePage() {
  const { t, dir } = useLanguage()
  const [products, setProducts] = useState<Product[]>([])
  const [loadState, setLoadState] = useState<'loading' | 'ready' | 'error'>('loading')
  const [filteredProducts, setFilteredProducts] = useState<Product[]>([])
  const [categories, setCategories] = useState<string[]>([t.store.all])
  const [selectedCategory, setSelectedCategory] = useState(t.store.all)
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState(t.store.newest)
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null)
  const [orderProduct, setOrderProduct] = useState<Product | null>(null)

  useEffect(() => {
    ProductsAPI.getAll()
      .then((allProducts) => {
        setProducts(allProducts)
        setLoadState('ready')
      })
      .catch((error) => {
        console.error('Error loading products:', error)
        setLoadState('error')
      })
  }, [])

  useEffect(() => {
    setCategories([t.store.all, ...Array.from(new Set(products.map(p => p.category)))])
    setSelectedCategory(t.store.all)
  }, [products, t.store.all])

  useEffect(() => {
    let result = [...products]
    
    // Filter by category
    if (selectedCategory !== t.store.all) {
      result = result.filter(p => p.category === selectedCategory)
    }
    
    // Filter by search
    if (searchQuery) {
      result = result.filter(p => 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase())
      )
    }
    
    // Sort
    switch (sortBy) {
      case t.store.priceLowHigh:
        result.sort((a, b) => a.price - b.price)
        break
      case t.store.priceHighLow:
        result.sort((a, b) => b.price - a.price)
        break
      default:
        result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    }
    
    setFilteredProducts(result)
  }, [products, selectedCategory, searchQuery, sortBy, t.store])

  return (
    <main className="min-h-screen bg-secondary-900" dir={dir}>
      {/* Hero Section */}
      <section className="relative pt-32 pb-20 overflow-hidden bg-gradient-to-br from-secondary-900 via-secondary-800 to-secondary-900">
        {/* Background */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary-500/10 rounded-full blur-[120px]"></div>
          <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary-600/10 rounded-full blur-[120px]"></div>
        </div>

        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-4xl mx-auto"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-3 px-5 py-2.5 bg-gradient-to-r from-primary-500/20 to-primary-600/20 border border-primary-500/30 text-primary-400 rounded-full text-sm font-medium mb-8 backdrop-blur-sm"
            >
              <HiSparkles className="text-lg animate-pulse" />
              <span>{t.store.title}</span>
            </motion.div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6">
              {t.store.subtitle}
            </h1>
            
            <p className="text-xl text-gray-400 mb-10 max-w-2xl mx-auto">
              {t.store.subtitle}
            </p>

            {/* Search Bar */}
            <div className="relative max-w-2xl mx-auto">
              <div className="relative">
                <input
                  type="text"
                  placeholder={t.store.searchPlaceholder}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl py-5 px-6 pr-14 text-white placeholder-gray-500 focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all text-lg"
                />
                <FaSearch className={`absolute ${dir === 'rtl' ? 'right-5' : 'left-5'} top-1/2 -translate-y-1/2 text-gray-500 text-xl`} />
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Bar */}
      <section className="py-8 border-y border-white/5 bg-secondary-800/50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: HiShieldCheck, title: t.store.guarantee },
              { icon: FaHeadset, title: t.store.support247 },
              { icon: FaCreditCard, title: t.store.securePayment },
              { icon: FaTruck, title: t.store.freeDelivery },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="flex items-center gap-4 group"
              >
                <div className="w-12 h-12 bg-primary-500/20 rounded-xl flex items-center justify-center group-hover:bg-primary-500/30 transition-colors">
                  <feature.icon className="text-xl text-primary-400" />
                </div>
                <div>
                  <h4 className="font-bold text-white text-sm">{feature.title}</h4>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Categories & Products */}
      <section className="py-16 bg-secondary-900">
        <div className="container mx-auto px-4">
          {/* Categories */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <div className="flex flex-wrap items-center justify-center gap-3">
              {categories.map((category, index) => {
                const isActive = selectedCategory === category
                
                return (
                  <motion.button
                    key={category}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.05 }}
                    onClick={() => setSelectedCategory(category)}
                    className={`flex items-center gap-2 px-5 py-3 rounded-xl font-medium transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-lg shadow-primary-500/30'
                        : 'bg-secondary-800 text-gray-400 hover:bg-secondary-700 hover:text-white border border-secondary-700'
                    }`}
                  >
                    <span>{category}</span>
                    {isActive && products.filter(p => category === t.store.all || p.category === category).length > 0 && (
                      <span className="bg-white/20 px-2 py-0.5 rounded-full text-xs">
                        {category === t.store.all ? products.length : products.filter(p => p.category === category).length}
                      </span>
                    )}
                  </motion.button>
                )
              })}
            </div>
          </motion.div>

          {/* Filters & Sort */}
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div className="flex items-center gap-4">
              <span className="text-gray-400">
                {filteredProducts.length} {t.cart.product}
              </span>
            </div>
            
            <div className="flex items-center gap-4">
              {/* Sort */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="appearance-none bg-secondary-800 border border-secondary-700 rounded-xl px-4 py-2.5 pr-10 text-white focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all cursor-pointer"
                >
                  <option value={t.store.newest}>{t.store.newest}</option>
                  <option value={t.store.priceLowHigh}>{t.store.priceLowHigh}</option>
                  <option value={t.store.priceHighLow}>{t.store.priceHighLow}</option>
                </select>
                <FaFilter className={`absolute ${dir === 'rtl' ? 'left-3' : 'right-3'} top-1/2 -translate-y-1/2 text-gray-500 pointer-events-none`} />
              </div>
              
              {/* View Toggle */}
              <div className="flex items-center bg-secondary-800 border border-secondary-700 rounded-xl p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2.5 rounded-lg transition-all ${
                    viewMode === 'grid' ? 'bg-primary-500 text-white' : 'text-gray-400 hover:text-white'
                  }`}
                  title={t.store.gridView}
                >
                  <FaTh />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2.5 rounded-lg transition-all ${
                    viewMode === 'list' ? 'bg-primary-500 text-white' : 'text-gray-400 hover:text-white'
                  }`}
                  title={t.store.listView}
                >
                  <FaList />
                </button>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <AnimatePresence mode="wait">
            {filteredProducts.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center py-20"
              >
                <div className="w-20 h-20 bg-secondary-800 rounded-full flex items-center justify-center mx-auto mb-6">
                  <FaSearch className="text-3xl text-gray-500" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">
                  {loadState === 'loading' ? t.common.loading : loadState === 'error' ? t.common.error : t.store.noProducts}
                </h3>
              </motion.div>
            ) : (
              <motion.div
                layout
                className={viewMode === 'grid' 
                  ? 'grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8'
                  : 'flex flex-col gap-6'
                }
              >
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    viewMode={viewMode}
                    onQuickView={setQuickViewProduct}
                    onOrder={setOrderProduct}
                  />
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary-600 to-primary-500">
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzR2Mi0yNHYtMmgxMnpNMzYgMjR2Mkgydi0yaDEyeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center max-w-3xl mx-auto"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">
              لم تجد ما تبحث عنه؟
            </h2>
            <p className="text-xl text-white/80 mb-10">
              نحن نصمم برامج مخصصة حسب احتياجاتك. تواصل معنا لنناقش مشروعك
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-white text-primary-600 font-bold py-4 px-10 rounded-2xl hover:bg-gray-100 transition-all duration-300 shadow-2xl hover:shadow-3xl transform hover:-translate-y-1 text-lg flex items-center justify-center gap-3"
              >
                <FaHeadset />
                <span>تواصل معنا</span>
              </Link>
              <Link
                href="tel:+9647713863214"
                className="border-2 border-white text-white font-bold py-4 px-10 rounded-2xl hover:bg-white hover:text-primary-600 transition-all duration-300 text-lg"
              >
                اتصل الآن
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Modals */}
      <QuickViewModal
        product={quickViewProduct}
        isOpen={!!quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onOrder={(product) => {
          setQuickViewProduct(null)
          setOrderProduct(product)
        }}
      />
      
      <OrderModal
        product={orderProduct}
        isOpen={!!orderProduct}
        onClose={() => setOrderProduct(null)}
      />
    </main>
  )
}
