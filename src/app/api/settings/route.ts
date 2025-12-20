import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET - جلب إعدادات الموقع
export async function GET() {
  try {
    let settings = await prisma.siteSetting.findFirst();
    
    // إنشاء إعدادات افتراضية إذا لم توجد
    if (!settings) {
      settings = await prisma.siteSetting.create({
        data: {} // سيستخدم القيم الافتراضية
      });
    }
    
    return NextResponse.json(settings);
  } catch (error) {
    console.error('Error fetching settings:', error);
    return NextResponse.json({ error: 'فشل في جلب الإعدادات' }, { status: 500 });
  }
}

// PUT - تحديث إعدادات الموقع
export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    
    let settings = await prisma.siteSetting.findFirst();
    
    if (settings) {
      settings = await prisma.siteSetting.update({
        where: { id: settings.id },
        data: {
          siteName: body.siteName,
          siteDescription: body.siteDescription,
          email: body.email,
          phone: body.phone,
          whatsapp: body.whatsapp,
          address: body.address,
          facebook: body.facebook,
          instagram: body.instagram,
          twitter: body.twitter,
          telegram: body.telegram,
        }
      });
    } else {
      settings = await prisma.siteSetting.create({
        data: {
          siteName: body.siteName,
          siteDescription: body.siteDescription,
          email: body.email,
          phone: body.phone,
          whatsapp: body.whatsapp,
          address: body.address,
          facebook: body.facebook,
          instagram: body.instagram,
          twitter: body.twitter,
          telegram: body.telegram,
        }
      });
    }
    
    return NextResponse.json(settings);
  } catch (error) {
    console.error('Error updating settings:', error);
    return NextResponse.json({ error: 'فشل في تحديث الإعدادات' }, { status: 500 });
  }
}
