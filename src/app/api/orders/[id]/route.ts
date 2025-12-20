import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET - جلب طلب واحد
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const order = await prisma.order.findUnique({
      where: { id },
      include: {
        items: true,
        customer: true
      }
    });
    
    if (!order) {
      return NextResponse.json({ error: 'الطلب غير موجود' }, { status: 404 });
    }
    
    return NextResponse.json(order);
  } catch (error) {
    console.error('Error fetching order:', error);
    return NextResponse.json({ error: 'فشل في جلب الطلب' }, { status: 500 });
  }
}

// PUT - تحديث طلب
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    const order = await prisma.order.update({
      where: { id },
      data: {
        status: body.status,
        notes: body.notes,
      },
      include: {
        items: true,
        customer: true
      }
    });
    
    return NextResponse.json(order);
  } catch (error) {
    console.error('Error updating order:', error);
    return NextResponse.json({ error: 'فشل في تحديث الطلب' }, { status: 500 });
  }
}

// DELETE - حذف طلب
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    
    // حذف عناصر الطلب أولاً (سيتم تلقائياً بسبب onDelete: Cascade)
    await prisma.order.delete({
      where: { id }
    });
    
    return NextResponse.json({ message: 'تم حذف الطلب بنجاح' });
  } catch (error) {
    console.error('Error deleting order:', error);
    return NextResponse.json({ error: 'فشل في حذف الطلب' }, { status: 500 });
  }
}
