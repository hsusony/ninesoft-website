import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET - جلب عميل واحد
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const customer = await prisma.customer.findUnique({
      where: { id: parseInt(id) },
      include: {
        orders: {
          include: { items: true }
        }
      }
    });
    
    if (!customer) {
      return NextResponse.json({ error: 'العميل غير موجود' }, { status: 404 });
    }
    
    return NextResponse.json(customer);
  } catch (error) {
    console.error('Error fetching customer:', error);
    return NextResponse.json({ error: 'فشل في جلب العميل' }, { status: 500 });
  }
}

// PUT - تحديث عميل
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    const customer = await prisma.customer.update({
      where: { id: parseInt(id) },
      data: {
        name: body.name,
        email: body.email,
        phone: body.phone,
      }
    });
    
    return NextResponse.json(customer);
  } catch (error) {
    console.error('Error updating customer:', error);
    return NextResponse.json({ error: 'فشل في تحديث العميل' }, { status: 500 });
  }
}

// DELETE - حذف عميل
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.customer.delete({
      where: { id: parseInt(id) }
    });
    
    return NextResponse.json({ message: 'تم حذف العميل بنجاح' });
  } catch (error) {
    console.error('Error deleting customer:', error);
    return NextResponse.json({ error: 'فشل في حذف العميل' }, { status: 500 });
  }
}
