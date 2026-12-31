import { NextRequest, NextResponse } from 'next/server'
import { SESSION_COOKIE, verifySessionToken } from '@/lib/adminSession'

// كل مسارات الـ API محمية افتراضياً، ما عدا ما يحتاجه زوار الموقع
const PUBLIC_ROUTES: { method: string; path: RegExp }[] = [
  { method: 'POST', path: /^\/api\/auth\/(login|logout)$/ },
  { method: 'GET', path: /^\/api\/auth\/session$/ },
  { method: 'GET', path: /^\/api\/products(\/\d+)?$/ },
  { method: 'GET', path: /^\/api\/settings$/ },
  { method: 'POST', path: /^\/api\/(orders|messages|agent-requests|visits)$/ },
  { method: 'PUT', path: /^\/api\/visits\/\d+$/ },
]

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const isPublic = PUBLIC_ROUTES.some((r) => r.method === request.method && r.path.test(pathname))
  if (isPublic) return NextResponse.next()

  if (await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value)) {
    return NextResponse.next()
  }
  return NextResponse.json({ error: 'غير مصرح' }, { status: 401 })
}

export const config = { matcher: '/api/:path*' }
