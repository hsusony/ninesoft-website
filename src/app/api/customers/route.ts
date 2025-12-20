import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET - جلب جميع العملاء
export async function GET() {
  try {
    const customers = await prisma.customer.findMany({
      include: {
        orders: {
          include: { items: true }
        }
      },
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json(customers);
  } catch (error) {
    console.error('Error fetching customers:', error);
    return NextResponse.json({ error: 'فشل في جلب العملاء' }, { status: 500 });
  }
}

// POST - إضافة عميل جديد
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // التحقق من عدم وجود عميل بنفس البريد
    const existingCustomer = await prisma.customer.findUnique({
      where: { email: body.email }
    });
    
    if (existingCustomer) {
      return NextResponse.json({ error: 'العميل موجود بالفعل' }, { status: 400 });
    }
    
    const customer = await prisma.customer.create({
      data: {
        name: body.name,
        email: body.email,
        phone: body.phone,
      }
    });
    
    return NextResponse.json(customer, { status: 201 });
  } catch (error) {
    console.error('Error creating customer:', error);
    return NextResponse.json({ error: 'فشل في إنشاء العميل' }, { status: 500 });
  }
}
