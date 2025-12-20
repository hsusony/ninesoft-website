import type { Metadata } from 'next'
import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import AdminLoginButton from '@/components/AdminLoginButton'
import VisitorTracker from '@/components/VisitorTracker'

export const metadata: Metadata = {
  title: 'NineSoft - شركة برمجيات متخصصة | حلول تقنية مبتكرة',
  description: 'NineSoft شركة برمجيات رائدة متخصصة في تطوير التطبيقات والمواقع الإلكترونية والحلول التقنية المتكاملة',
  keywords: 'برمجيات، تطوير تطبيقات، مواقع إلكترونية، حلول تقنية، NineSoft',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ar" dir="rtl">
      <body className="font-arabic">
        <VisitorTracker />
        <Header />
        <main>{children}</main>
        <Footer />
        <AdminLoginButton />
      </body>
    </html>
  )
}
