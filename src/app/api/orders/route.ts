import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET - جلب جميع الطلبات
export async function GET() {
  try {
    const orders = await prisma.order.findMany({
      include: {
        items: true,
        customer: true
      },
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json(orders);
  } catch (error) {
    console.error('Error fetching orders:', error);
    return NextResponse.json({ error: 'فشل في جلب الطلبات' }, { status: 500 });
  }
}

// POST - إنشاء طلب جديد
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    // البحث عن العميل أو إنشائه
    let customer = await prisma.customer.findUnique({
      where: { email: body.customerEmail }
    });
    
    if (!customer) {
      customer = await prisma.customer.create({
        data: {
          name: body.customerName,
          email: body.customerEmail,
          phone: body.customerPhone,
        }
      });
    }
    
    // إنشاء الطلب مع العناصر
    const order = await prisma.order.create({
      data: {
        customerName: body.customerName,
        customerEmail: body.customerEmail,
        customerPhone: body.customerPhone,
        total: parseFloat(body.total),
        status: body.status || 'جديد',
        notes: body.notes || null,
        customerId: customer.id,
        items: {
          create: body.items.map((item: { productId: number; productName: string; quantity: number; price: number }) => ({
            productId: item.productId,
            productName: item.productName,
            quantity: item.quantity,
            price: item.price,
          }))
        }
      },
      include: {
        items: true,
        customer: true
      }
    });
    
    // تحديث إحصائيات العميل
    await prisma.customer.update({
      where: { id: customer.id },
      data: {
        ordersCount: { increment: 1 },
        totalSpent: { increment: order.total }
      }
    });
    
    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json({ error: 'فشل في إنشاء الطلب' }, { status: 500 });
  }
}
