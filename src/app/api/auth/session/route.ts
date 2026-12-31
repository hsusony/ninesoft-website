import { NextRequest, NextResponse } from 'next/server'
import { SESSION_COOKIE, verifySessionToken } from '@/lib/adminSession'

// GET - هل جلسة الأدمن صالحة؟
export async function GET(request: NextRequest) {
  const authenticated = await verifySessionToken(request.cookies.get(SESSION_COOKIE)?.value)
  return NextResponse.json({ authenticated })
}
