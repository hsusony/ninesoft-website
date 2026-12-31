import { NextRequest, NextResponse } from 'next/server'
import { SESSION_COOKIE, SESSION_MAX_AGE, createSessionToken, isAdminConfigured, verifyCredentials } from '@/lib/adminSession'

// POST - تسجيل دخول الأدمن
export async function POST(request: NextRequest) {
  if (!isAdminConfigured()) {
    console.error('Admin login needs ADMIN_USERNAME, ADMIN_PASSWORD and ADMIN_SESSION_SECRET (32+ characters)')
    return NextResponse.json({ error: 'تسجيل الدخول غير مُعد على السيرفر' }, { status: 503 })
  }

  const body = await request.json().catch(() => null)
  if (!(await verifyCredentials(body?.username, body?.password))) {
    return NextResponse.json({ error: 'اسم المستخدم أو كلمة المرور غير صحيحة' }, { status: 401 })
  }

  const response = NextResponse.json({ authenticated: true })
  response.cookies.set(SESSION_COOKIE, await createSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'strict',
    path: '/',
    maxAge: SESSION_MAX_AGE,
  })
  return response
}
