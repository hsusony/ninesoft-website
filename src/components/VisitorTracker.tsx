'use client'

import { useEffect, useRef } from 'react'
import { usePathname } from 'next/navigation'
import { VisitsAPI } from '@/lib/dbApi'

// أسماء الصفحات بالعربية
const pageNames: Record<string, string> = {
  '/': 'الرئيسية',
  '/about': 'من نحن',
  '/services': 'خدماتنا',
  '/store': 'المتجر',
  '/portfolio': 'أعمالنا',
  '/contact': 'اتصل بنا',
  '/agent-request': 'طلب وكالة',
  '/admin': 'لوحة التحكم'
}

// تحديد نوع الجهاز
const getDeviceType = (): 'desktop' | 'mobile' | 'tablet' => {
  if (typeof window === 'undefined') return 'desktop'
  
  const ua = navigator.userAgent.toLowerCase()
  const width = window.innerWidth
  
  if (/(tablet|ipad|playbook|silk)|(android(?!.*mobi))/i.test(ua)) {
    return 'tablet'
  }
  if (/mobile|android|iphone|ipod|blackberry|opera mini|iemobile/i.test(ua) || width < 768) {
    return 'mobile'
  }
  return 'desktop'
}

// تحديد المتصفح
const getBrowser = (): string => {
  if (typeof window === 'undefined') return 'Unknown'
  
  const ua = navigator.userAgent
  
  if (ua.includes('Firefox')) return 'Firefox'
  if (ua.includes('SamsungBrowser')) return 'Samsung Browser'
  if (ua.includes('Opera') || ua.includes('OPR')) return 'Opera'
  if (ua.includes('Trident')) return 'IE'
  if (ua.includes('Edge')) return 'Edge'
  if (ua.includes('Edg')) return 'Edge'
  if (ua.includes('Chrome')) return 'Chrome'
  if (ua.includes('Safari')) return 'Safari'
  
  return 'Other'
}

// تحديد نظام التشغيل
const getOS = (): string => {
  if (typeof window === 'undefined') return 'Unknown'
  
  const ua = navigator.userAgent
  
  if (ua.includes('Windows')) return 'Windows'
  if (ua.includes('Mac OS')) return 'MacOS'
  if (ua.includes('Linux')) return 'Linux'
  if (ua.includes('Android')) return 'Android'
  if (ua.includes('iOS') || ua.includes('iPhone') || ua.includes('iPad')) return 'iOS'
  
  return 'Other'
}

// إنشاء معرف جلسة فريد
const getSessionId = (): string => {
  if (typeof window === 'undefined') return ''
  
  let sessionId = sessionStorage.getItem('visitor_session_id')
  if (!sessionId) {
    sessionId = `session_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
    sessionStorage.setItem('visitor_session_id', sessionId)
  }
  return sessionId
}

export default function VisitorTracker() {
  const pathname = usePathname()
  const startTimeRef = useRef<number>(Date.now())
  const sessionIdRef = useRef<string>('')
  const visitIdRef = useRef<number | null>(null)

  useEffect(() => {
    // لا نتتبع صفحة الأدمن
    if (pathname === '/admin') return

    const sessionId = getSessionId()
    sessionIdRef.current = sessionId
    startTimeRef.current = Date.now()

    // تسجيل الزيارة
    const trackVisit = async () => {
      try {
        const visit = {
          page: pathname,
          pageName: pageNames[pathname] || pathname,
          referrer: document.referrer || 'Direct',
          userAgent: navigator.userAgent,
          device: getDeviceType(),
          browser: getBrowser(),
          os: getOS(),
          country: 'العراق',
          city: '',
          ip: '',
          sessionId: sessionId,
          duration: 0
        }

        const result = await VisitsAPI.create(visit)
        visitIdRef.current = result.id
      } catch (error) {
        console.error('Error tracking visit:', error)
      }
    }

    trackVisit()

    // تحديث مدة الزيارة عند مغادرة الصفحة
    const updateDuration = async () => {
      if (visitIdRef.current) {
        const duration = Math.round((Date.now() - startTimeRef.current) / 1000)
        try {
          await VisitsAPI.updateDuration(visitIdRef.current, duration)
        } catch (error) {
          console.error('Error updating visit duration:', error)
        }
      }
    }

    // تحديث المدة عند مغادرة الصفحة
    window.addEventListener('beforeunload', updateDuration)
    
    // تحديث المدة بشكل دوري كل 60 ثانية (بدلاً من 30 لتقليل الضغط)
    const interval = setInterval(async () => {
      if (visitIdRef.current) {
        const duration = Math.round((Date.now() - startTimeRef.current) / 1000)
        try {
          await VisitsAPI.updateDuration(visitIdRef.current, duration)
        } catch (error) {
          console.error('Error updating visit duration:', error)
        }
      }
    }, 60000)

    return () => {
      updateDuration()
      window.removeEventListener('beforeunload', updateDuration)
      clearInterval(interval)
    }
  }, [pathname])

  return null
}
