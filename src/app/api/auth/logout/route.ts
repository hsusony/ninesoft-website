import { NextResponse } from 'next/server'
import { SESSION_COOKIE } from '@/lib/adminSession'

// POST - تسجيل خروج الأدمن
export async function POST() {
  const response = NextResponse.json({ authenticated: false })
  response.cookies.set(SESSION_COOKIE, '', { httpOnly: true, sameSite: 'strict', path: '/', maxAge: 0 })
  return response
}
