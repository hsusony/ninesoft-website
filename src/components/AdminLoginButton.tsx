'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { FaUserCog, FaTimes } from 'react-icons/fa'

const AdminLoginButton = () => {
  const [isVisible, setIsVisible] = useState(true)
  const [isHovered, setIsHovered] = useState(false)

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: 100, opacity: 0 }}
          className="fixed left-0 top-1/2 -translate-y-1/2 z-50"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="relative">
            {/* Close Button */}
            <button
              onClick={() => setIsVisible(false)}
              className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity text-xs"
            >
              <FaTimes />
            </button>

            {/* Main Button */}
            <Link href="/admin">
              <motion.div
                whileHover={{ x: -5 }}
                className="flex items-center gap-3 bg-gradient-to-r from-secondary-800 to-secondary-900 text-white py-4 px-5 rounded-r-2xl shadow-2xl cursor-pointer"
              >
                <div className="w-10 h-10 bg-primary-500 rounded-xl flex items-center justify-center">
                  <FaUserCog className="text-xl" />
                </div>
                <AnimatePresence>
                  {isHovered && (
                    <motion.span
                      initial={{ width: 0, opacity: 0 }}
                      animate={{ width: 'auto', opacity: 1 }}
                      exit={{ width: 0, opacity: 0 }}
                      className="font-semibold whitespace-nowrap overflow-hidden"
                    >
                      دخول الأدمن
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.div>
            </Link>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export default AdminLoginButton
