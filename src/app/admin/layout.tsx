'use client'

import { useEffect } from 'react'

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  useEffect(() => {
    // إخفاء Header و Footer في صفحة الأدمن
    const header = document.querySelector('header')
    const footer = document.querySelector('footer')
    const adminButton = document.querySelector('.fixed.left-0')
    
    if (header) header.style.display = 'none'
    if (footer) footer.style.display = 'none'
    if (adminButton) (adminButton as HTMLElement).style.display = 'none'

    return () => {
      // إعادة إظهارهم عند مغادرة الصفحة
      if (header) header.style.display = ''
      if (footer) footer.style.display = ''
      if (adminButton) (adminButton as HTMLElement).style.display = ''
    }
  }, [])

  return <>{children}</>
}
