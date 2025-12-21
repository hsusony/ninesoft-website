'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { FaShoppingCart, FaStar, FaHeart, FaShare, FaCheck, FaArrowRight, FaMinus, FaPlus, FaTag, FaShieldAlt } from 'react-icons/fa'
import { HiSparkles, HiLightningBolt } from 'react-icons/hi'
import { useLanguage } from '@/lib/LanguageContext'

// Product Data (in real app, this would come from API)
const getProduct = (id: string) => ({
  id: parseInt(id),
  name: 'E-commerce Management System',
  description: 'Integrated system for managing your online store with advanced control panel. Includes all features you need to manage your store efficiently.',
  longDescription: `NineSoft E-commerce Management System is the perfect solution for business owners who want to create and manage a professional online store.

The system features an easy and intuitive user interface, with a comprehensive control panel that enables you to manage all aspects of your store from one place.

Key Features:
• Product and inventory management
• Advanced order system
• Detailed reports and statistics
• Multiple payment gateway support
• Discount and coupon system
• Customer and shipping management
• Integration with shipping companies
• Arabic and English language support`,
  price: 2500,
  originalPrice: 3500,
  category: 'Integrated Systems',
  rating: 4.9,
  reviews: 45,
  sales: 156,
  features: [
    'Advanced and easy-to-use control panel',
    'Automatic inventory management',
    'Detailed sales reports',
    'One year technical support',
    'Free updates',
    'Payment gateway integration',
    'Smart notification system',
    'Multi-language support',
  ],
  requirements: [
    'Linux/Windows hosting',
    'PHP 8.0 or newer',
    'MySQL 5.7 or newer',
    'SSL Certificate',
  ],
  images: ['/products/ecommerce-1.png', '/products/ecommerce-2.png', '/products/ecommerce-3.png'],
})

const relatedProducts = [
  { id: 4, name: 'Appointment Booking System', price: 1800, rating: 4.9 },
  { id: 7, name: 'POS System', price: 3200, rating: 4.9 },
  { id: 6, name: 'Task Management App', price: 1200, rating: 4.8 },
]

export default function ProductPage({ params }: { params: { id: string } }) {
  const { t, dir } = useLanguage()
  const product = getProduct(params.id)
  const [quantity, setQuantity] = useState(1)
  const [activeTab, setActiveTab] = useState('description')
  const discount = Math.round((1 - product.price / product.originalPrice) * 100)

  return (
    <main className="pt-24 pb-16 relative" dir={dir}>
      <div className="absolute inset-0 mesh-gradient opacity-30"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm text-secondary-500 mb-10 bg-white/50 backdrop-blur-sm rounded-xl px-5 py-3 inline-flex">
          <Link href="/" className="hover:text-primary-500 transition-colors">{t.nav.home}</Link>
          <span>/</span>
          <Link href="/store" className="hover:text-primary-500 transition-colors">{t.nav.store}</Link>
          <span>/</span>
          <span className="text-primary-500 font-medium">{product.name}</span>
        </nav>

        {/* Product Section */}
        <div className="grid lg:grid-cols-2 gap-16 mb-20">
          {/* Images */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="bg-gradient-to-br from-primary-400 via-primary-500 to-primary-600 rounded-[2rem] p-10 mb-6 relative overflow-hidden shadow-2xl shadow-primary-500/30">
              <div className="absolute inset-0 mesh-gradient opacity-30"></div>
              <div className="aspect-square flex items-center justify-center relative z-10">
                <div className="w-56 h-56 bg-white/20 backdrop-blur-sm rounded-[2rem] flex items-center justify-center">
                  <span className="text-[8rem] font-bold text-white/80">{product.id}</span>
                </div>
              </div>
              
              {/* Discount Badge */}
              <div className="absolute top-6 right-6 bg-green-500 text-white px-4 py-2 rounded-xl font-bold shadow-lg">
                {discount}% OFF
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="bg-white rounded-2xl p-6 cursor-pointer hover:ring-2 ring-primary-500 transition-all shadow-lg shadow-gray-200/50 border border-gray-100">
                  <div className="aspect-square flex items-center justify-center">
                    <div className="w-14 h-14 bg-gradient-to-br from-primary-100 to-primary-200 rounded-xl"></div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-2 bg-primary-100 text-primary-600 text-sm font-semibold rounded-xl mb-6">
              <FaTag />
              {product.category}
            </span>

            <h1 className="text-4xl font-bold text-secondary-800 mb-6">{product.name}</h1>

            <div className="flex items-center gap-6 mb-6">
              <div className="flex items-center gap-2">
                {[...Array(5)].map((_, i) => (
                  <FaStar
                    key={i}
                    className={`text-lg ${i < Math.floor(product.rating) ? 'text-yellow-500' : 'text-gray-300'}`}
                  />
                ))}
                <span className="text-secondary-600 font-medium mr-2">({product.reviews} reviews)</span>
              </div>
              <span className="w-px h-5 bg-gray-300"></span>
              <span className="text-secondary-600">{product.sales} sales</span>
            </div>

            <p className="text-lg text-secondary-600 leading-relaxed mb-8">{product.description}</p>

            {/* Price */}
            <div className="bg-white rounded-[2rem] p-8 mb-8 shadow-xl shadow-gray-200/50 border border-gray-100">
              <div className="flex items-center gap-4 mb-6">
                <span className="text-5xl font-bold text-primary-500">${product.price.toLocaleString()}</span>
                <span className="text-xl text-secondary-400 line-through">${product.originalPrice.toLocaleString()}</span>
              </div>

              {/* Quantity */}
              <div className="flex items-center gap-6 mb-8">
                <span className="text-secondary-700 font-semibold">{t.cart.quantity}:</span>
                <div className="flex items-center bg-gray-100 rounded-2xl overflow-hidden">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-5 py-3 hover:bg-gray-200 transition-colors"
                  >
                    <FaMinus size={14} />
                  </button>
                  <span className="px-8 py-3 font-bold text-xl">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-5 py-3 hover:bg-gray-200 transition-colors"
                  >
                    <FaPlus size={14} />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-4">
                <button className="flex-1 btn-primary flex items-center justify-center gap-3 text-lg">
                  <FaShoppingCart />
                  {t.store.addToCart}
                </button>
                <button className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center hover:bg-red-50 hover:text-red-500 transition-all">
                  <FaHeart className="text-xl" />
                </button>
                <button className="w-14 h-14 bg-gray-100 rounded-2xl flex items-center justify-center hover:bg-primary-50 hover:text-primary-500 transition-all">
                  <FaShare className="text-xl" />
                </button>
              </div>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4">
              {product.features.slice(0, 4).map((feature, index) => (
                <div key={index} className="flex items-center gap-3 bg-white rounded-xl p-4 shadow-lg shadow-gray-100/50 border border-gray-100">
                  <div className="w-8 h-8 bg-green-100 rounded-xl flex items-center justify-center">
                    <FaCheck className="text-green-500" />
                  </div>
                  <span className="text-secondary-600 font-medium">{feature}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Tabs */}
        <div className="mb-20">
          <div className="flex border-b-2 border-gray-200 mb-10">
            {[
              { id: 'description', label: 'Description' },
              { id: 'features', label: 'Features' },
              { id: 'requirements', label: 'Requirements' },
              { id: 'reviews', label: 'Reviews' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`px-8 py-5 font-semibold text-lg transition-colors relative ${
                  activeTab === tab.id
                    ? 'text-primary-500'
                    : 'text-secondary-500 hover:text-secondary-700'
                }`}
              >
                {tab.label}
                {activeTab === tab.id && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary-500"
                  />
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="bg-white rounded-[2rem] p-10 shadow-xl shadow-gray-200/50 border border-gray-100">
            {activeTab === 'description' && (
              <div className="prose prose-lg max-w-none text-secondary-600 whitespace-pre-line leading-relaxed">
                {product.longDescription}
              </div>
            )}

            {activeTab === 'features' && (
              <div className="grid md:grid-cols-2 gap-5">
                {product.features.map((feature, index) => (
                  <div key={index} className="flex items-center gap-4 p-5 bg-gradient-to-r from-primary-50 to-white rounded-2xl border border-primary-100">
                    <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center">
                      <FaCheck className="text-primary-500" />
                    </div>
                    <span className="text-secondary-700 font-medium">{feature}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'requirements' && (
              <div className="space-y-5">
                <h3 className="text-2xl font-bold text-secondary-800 mb-6">System Requirements</h3>
                {product.requirements.map((req, index) => (
                  <div key={index} className="flex items-center gap-4 p-4 bg-gray-50 rounded-xl">
                    <div className="w-3 h-3 bg-primary-500 rounded-full"></div>
                    <span className="text-lg text-secondary-600">{req}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="text-center py-12">
                <div className="w-24 h-24 bg-yellow-100 rounded-3xl flex items-center justify-center mx-auto mb-6">
                  <FaStar className="text-5xl text-yellow-500" />
                </div>
                <div className="text-6xl font-bold text-secondary-800 mb-3">{product.rating}</div>
                <div className="text-lg text-secondary-500 mb-8">out of 5 - based on {product.reviews} reviews</div>
                <div className="flex justify-center gap-3">
                  {[5, 4, 3, 2, 1].map((star) => (
                    <div key={star} className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-xl">
                      <span className="font-medium text-secondary-600">{star}</span>
                      <FaStar className="text-yellow-500" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        <div>
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-3xl font-bold text-secondary-800">Related Products</h2>
            <Link href="/store" className="text-primary-500 font-semibold hover:underline">
              {t.common.viewAll}
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {relatedProducts.map((product) => (
              <Link
                key={product.id}
                href={`/store/${product.id}`}
                className="bg-white rounded-[2rem] overflow-hidden group hover:-translate-y-3 transition-all duration-500 shadow-xl shadow-gray-200/50 border border-gray-100"
              >
                <div className="h-48 bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 mesh-gradient opacity-30"></div>
                  <span className="text-6xl font-bold text-white/80 relative z-10">{product.id}</span>
                </div>
                <div className="p-8">
                  <h3 className="font-bold text-xl text-secondary-800 group-hover:text-primary-500 transition-colors mb-4">
                    {product.name}
                  </h3>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-primary-500">${product.price.toLocaleString()}</span>
                    <div className="flex items-center gap-2 bg-yellow-50 px-3 py-1.5 rounded-lg">
                      <FaStar className="text-yellow-500" />
                      <span className="font-semibold text-secondary-700">{product.rating}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </main>
  )
}
