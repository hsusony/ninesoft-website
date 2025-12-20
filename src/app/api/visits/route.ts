import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET - جلب جميع الزيارات مع الإحصائيات
export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const withStats = searchParams.get('stats') === 'true';
    
    const visits = await prisma.visit.findMany({
      orderBy: { createdAt: 'desc' },
      take: withStats ? undefined : 100
    });
    
    if (withStats) {
      // حساب الإحصائيات
      const totalVisits = visits.length;
      const uniqueSessions = new Set(visits.map(v => v.sessionId)).size;
      
      // إحصائيات الأجهزة
      const deviceStats: Record<string, number> = {};
      visits.forEach(v => {
        deviceStats[v.device] = (deviceStats[v.device] || 0) + 1;
      });
      
      // إحصائيات المتصفحات
      const browserStats: Record<string, number> = {};
      visits.forEach(v => {
        browserStats[v.browser] = (browserStats[v.browser] || 0) + 1;
      });
      
      // إحصائيات الصفحات
      const pageStats: Record<string, number> = {};
      visits.forEach(v => {
        pageStats[v.pageName] = (pageStats[v.pageName] || 0) + 1;
      });
      
      // إحصائيات يومية (آخر 7 أيام)
      const dailyStats: Record<string, number> = {};
      const sevenDaysAgo = new Date();
      sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
      
      visits
        .filter(v => new Date(v.createdAt) >= sevenDaysAgo)
        .forEach(v => {
          const date = new Date(v.createdAt).toLocaleDateString('ar-IQ');
          dailyStats[date] = (dailyStats[date] || 0) + 1;
        });
      
      // متوسط مدة الزيارة
      const avgDuration = visits.length > 0 
        ? Math.round(visits.reduce((acc, v) => acc + v.duration, 0) / visits.length)
        : 0;
      
      // زيارات اليوم
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayVisits = visits.filter(v => new Date(v.createdAt) >= today).length;
      
      return NextResponse.json({
        visits,
        stats: {
          totalVisits,
          uniqueSessions,
          todayVisits,
          avgDuration,
          deviceStats,
          browserStats,
          pageStats,
          dailyStats
        }
      });
    }
    
    return NextResponse.json(visits);
  } catch (error) {
    console.error('Error fetching visits:', error);
    return NextResponse.json({ error: 'فشل في جلب الزيارات' }, { status: 500 });
  }
}

// POST - تسجيل زيارة جديدة
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const visit = await prisma.visit.create({
      data: {
        page: body.page,
        pageName: body.pageName,
        referrer: body.referrer || '',
        userAgent: body.userAgent || '',
        device: body.device || 'desktop',
        browser: body.browser || 'unknown',
        os: body.os || 'unknown',
        country: body.country || 'غير معروف',
        city: body.city || 'غير معروف',
        ip: body.ip || '',
        sessionId: body.sessionId,
        duration: body.duration || 0,
      }
    });
    
    return NextResponse.json(visit, { status: 201 });
  } catch (error) {
    console.error('Error creating visit:', error);
    return NextResponse.json({ error: 'فشل في تسجيل الزيارة' }, { status: 500 });
  }
}
