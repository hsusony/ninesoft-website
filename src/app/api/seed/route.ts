import { NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// POST - إضافة بيانات افتراضية للتجربة
export async function POST() {
  try {
    // التحقق من وجود منتجات
    const existingProducts = await prisma.product.count();
    
    if (existingProducts === 0) {
      // إضافة المنتجات الافتراضية
      const products = [
        {
          name: 'برنامج نقاط البيع NinePos',
          description: 'نظام نقاط بيع متكامل يدعم الباركود والفواتير الإلكترونية وإدارة المخزون',
          price: 150000,
          category: 'أنظمة نقاط البيع',
          badge: 'الأكثر مبيعاً',
          rating: 5,
          reviews: 128,
        },
        {
          name: 'برنامج إدارة المخازن NineStock',
          description: 'نظام شامل لإدارة المخازن والجرد وتتبع المنتجات مع تقارير مفصلة',
          price: 100000,
          category: 'إدارة المخزون',
          badge: 'جديد',
          rating: 4.8,
          reviews: 89,
        },
        {
          name: 'برنامج المحاسبة NineAcc',
          description: 'نظام محاسبي متكامل يشمل الفواتير والمصروفات والتقارير المالية',
          price: 200000,
          category: 'المحاسبة',
          badge: 'متميز',
          rating: 4.9,
          reviews: 156,
        },
        {
          name: 'باركود سكانر Honeywell',
          description: 'قارئ باركود لاسلكي عالي الدقة متوافق مع جميع أنظمتنا',
          price: 75000,
          category: 'الأجهزة',
          rating: 4.7,
          reviews: 67,
        },
        {
          name: 'طابعة الفواتير الحرارية',
          description: 'طابعة حرارية 80mm سريعة وموثوقة لطباعة الفواتير',
          price: 85000,
          category: 'الأجهزة',
          badge: 'عرض خاص',
          rating: 4.6,
          reviews: 45,
        },
        {
          name: 'درج النقود المعدني',
          description: 'درج نقود معدني متين مع 5 خانات للنقود الورقية و8 للمعدنية',
          price: 45000,
          category: 'الأجهزة',
          rating: 4.5,
          reviews: 34,
        },
        {
          name: 'شاشة العميل LED',
          description: 'شاشة عرض للعميل LED لعرض المبالغ والعروض',
          price: 65000,
          category: 'الأجهزة',
          rating: 4.4,
          reviews: 23,
        },
        {
          name: 'باقة المتجر الشاملة',
          description: 'تشمل برنامج نقاط البيع + طابعة + باركود سكانر + درج نقود + تدريب',
          price: 350000,
          category: 'الباقات',
          badge: 'وفر 20%',
          rating: 5,
          reviews: 78,
        },
      ];

      await prisma.product.createMany({ data: products });
    }

    // التحقق من وجود إعدادات
    const existingSettings = await prisma.siteSetting.count();
    
    if (existingSettings === 0) {
      await prisma.siteSetting.create({
        data: {} // استخدام القيم الافتراضية
      });
    }

    return NextResponse.json({ 
      message: 'تم إضافة البيانات الافتراضية بنجاح',
      products: await prisma.product.count(),
      settings: await prisma.siteSetting.count()
    });
  } catch (error) {
    console.error('Error seeding database:', error);
    return NextResponse.json({ error: 'فشل في إضافة البيانات' }, { status: 500 });
  }
}
