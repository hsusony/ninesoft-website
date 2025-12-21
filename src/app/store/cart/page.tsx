'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import Link from 'next/link'
import { FaTrash, FaMinus, FaPlus, FaShoppingBag, FaArrowRight, FaArrowLeft, FaLock, FaCreditCard, FaTruck, FaShieldAlt, FaTag } from 'react-icons/fa'
import { HiSparkles, HiShoppingCart } from 'react-icons/hi'
import { useLanguage } from '@/lib/LanguageContext'

// Mock Cart Data
const initialCartItems = [
  {
    id: 1,
    name: 'E-commerce Management System',
    price: 2500,
    quantity: 1,
    category: 'Integrated Systems',
  },
  {
    id: 2,
    name: 'Professional Company Website Template',
    price: 450,
    quantity: 2,
    category: 'Website Templates',
  },
]

export default function CartPage() {
  const { t, dir } = useLanguage()
  const [cartItems, setCartItems] = useState(initialCartItems)
  const [couponCode, setCouponCode] = useState('')
  const [discount, setDiscount] = useState(0)

  const updateQuantity = (id: number, newQuantity: number) => {
    if (newQuantity < 1) return
    setCartItems(cartItems.map(item =>
      item.id === id ? { ...item, quantity: newQuantity } : item
    ))
  }

  const removeItem = (id: number) => {
    setCartItems(cartItems.filter(item => item.id !== id))
  }

  const applyCoupon = () => {
    if (couponCode.toLowerCase() === 'ninesoft10') {
      setDiscount(10)
    }
  }

  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const discountAmount = (subtotal * discount) / 100
  const total = subtotal - discountAmount

  return (
    <main className="pt-24 pb-16 min-h-screen relative" dir={dir}>
      <div className="absolute inset-0 mesh-gradient opacity-30"></div>
      
      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10"
        >
          <span className="section-badge">
            <HiShoppingCart className="text-sm" />
            {t.cart.title}
          </span>
          <h1 className="text-4xl font-bold text-secondary-800 mb-3">{t.cart.subtitle}</h1>
          <p className="text-lg text-secondary-500">
            {cartItems.length} {t.cart.itemsInCart}
          </p>
        </motion.div>

        {cartItems.length > 0 ? (
          <div className="grid lg:grid-cols-3 gap-10">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {cartItems.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-white rounded-[2rem] p-8 shadow-xl shadow-gray-200/50 border border-gray-100 hover:shadow-2xl transition-shadow duration-300"
                >
                  <div className="flex gap-8">
                    {/* Product Image */}
                    <div className="w-28 h-28 bg-gradient-to-br from-primary-400 to-primary-600 rounded-2xl flex items-center justify-center flex-shrink-0 shadow-lg shadow-primary-500/20">
                      <span className="text-4xl font-bold text-white">{item.id}</span>
                    </div>

                    {/* Product Details */}
                    <div className="flex-1">
                      <span className="inline-flex items-center gap-1 text-xs text-primary-600 font-semibold bg-primary-50 px-3 py-1 rounded-lg">
                        <FaTag />
                        {item.category}
                      </span>
                      <h3 className="font-bold text-xl text-secondary-800 mt-2 mb-4">{item.name}</h3>
                      
                      <div className="flex items-center justify-between">
                        {/* Quantity Controls */}
                        <div className="flex items-center bg-gray-100 rounded-2xl overflow-hidden">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="px-5 py-3 hover:bg-gray-200 transition-colors"
                          >
                            <FaMinus size={12} />
                          </button>
                          <span className="px-6 py-3 font-bold text-lg">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="px-5 py-3 hover:bg-gray-200 transition-colors"
                          >
                            <FaPlus size={12} />
                          </button>
                        </div>

                        {/* Price */}
                        <div className={dir === 'rtl' ? 'text-left' : 'text-right'}>
                          <div className="text-2xl font-bold text-primary-500">
                            ${(item.price * item.quantity).toLocaleString()}
                          </div>
                          {item.quantity > 1 && (
                            <div className="text-sm text-secondary-400">
                              ${item.price.toLocaleString()} × {item.quantity}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Remove Button */}
                    <button
                      onClick={() => removeItem(item.id)}
                      className="w-12 h-12 flex items-center justify-center text-red-500 hover:bg-red-50 rounded-2xl transition-colors self-start"
                      title={t.cart.remove}
                    >
                      <FaTrash />
                    </button>
                  </div>
                </motion.div>
              ))}

              {/* Continue Shopping */}
              <Link
                href="/store"
                className="inline-flex items-center gap-3 text-primary-500 hover:text-primary-600 font-semibold text-lg group"
              >
                {dir === 'rtl' ? (
                  <FaArrowRight className="group-hover:translate-x-1 transition-transform" />
                ) : (
                  <FaArrowLeft className="group-hover:-translate-x-1 transition-transform" />
                )}
                {t.cart.continueShopping}
              </Link>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="bg-white rounded-[2rem] p-8 shadow-xl shadow-gray-200/50 border border-gray-100 sticky top-28"
              >
                <h2 className="text-2xl font-bold text-secondary-800 mb-8">{t.cart.orderSummary}</h2>

                {/* Coupon */}
                <div className="mb-8">
                  <label className="text-sm text-secondary-600 font-semibold mb-3 block">{t.cart.couponCode}</label>
                  <div className="flex gap-3">
                    <input
                      type="text"
                      value={couponCode}
                      onChange={(e) => setCouponCode(e.target.value)}
                      placeholder={t.cart.promoCode}
                      className="input-field flex-1"
                    />
                    <button
                      onClick={applyCoupon}
                      className="px-5 py-3 bg-primary-100 text-primary-600 font-semibold rounded-xl hover:bg-primary-200 transition-colors"
                    >
                      {t.cart.applyCoupon}
                    </button>
                  </div>
                  {discount > 0 && (
                    <p className="text-green-500 text-sm mt-3 font-medium">✓ {t.cart.discount} {discount}%</p>
                  )}
                </div>

                {/* Summary */}
                <div className="space-y-4 border-t border-gray-100 pt-6 mb-8">
                  <div className="flex justify-between text-secondary-600 text-lg">
                    <span>{t.cart.subtotal}</span>
                    <span>${subtotal.toLocaleString()}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-green-500 text-lg">
                      <span>{t.cart.discount} ({discount}%)</span>
                      <span>-${discountAmount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-xl font-bold text-secondary-800 border-t border-gray-100 pt-4">
                    <span>{t.cart.finalTotal}</span>
                    <span className="text-primary-500 text-2xl">${total.toLocaleString()}</span>
                  </div>
                </div>

                {/* Checkout Button */}
                <button className="w-full btn-primary flex items-center justify-center gap-3 mb-6 text-lg">
                  <FaLock />
                  {t.cart.checkout}
                </button>

                {/* Trust Badges */}
                <div className="grid grid-cols-3 gap-3 text-center">
                  <div className="p-4 bg-gray-50 rounded-2xl">
                    <FaCreditCard className="text-xl text-primary-500 mx-auto mb-2" />
                    <span className="text-xs text-secondary-500 font-medium">{t.store.securePayment}</span>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-2xl">
                    <FaTruck className="text-xl text-primary-500 mx-auto mb-2" />
                    <span className="text-xs text-secondary-500 font-medium">{t.store.freeDelivery}</span>
                  </div>
                  <div className="p-4 bg-gray-50 rounded-2xl">
                    <FaShieldAlt className="text-xl text-primary-500 mx-auto mb-2" />
                    <span className="text-xs text-secondary-500 font-medium">{t.store.guarantee}</span>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        ) : (
          /* Empty Cart */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-20 bg-white rounded-[2rem] shadow-xl shadow-gray-200/50 border border-gray-100"
          >
            <div className="w-28 h-28 bg-gradient-to-br from-primary-100 to-primary-200 rounded-3xl flex items-center justify-center mx-auto mb-8">
              <FaShoppingBag className="text-5xl text-primary-500" />
            </div>
            <h2 className="text-3xl font-bold text-secondary-800 mb-4">{t.cart.empty}</h2>
            <p className="text-lg text-secondary-500 mb-10">{t.cart.emptyDesc}</p>
            <Link href="/store" className="btn-primary inline-flex items-center gap-3 text-lg">
              {dir === 'rtl' ? <FaArrowRight /> : <FaArrowLeft />}
              {t.cart.continueShopping}
            </Link>
          </motion.div>
        )}
      </div>
    </main>
  )
}
