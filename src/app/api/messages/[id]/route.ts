import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET - جلب رسالة واحدة
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const message = await prisma.message.findUnique({
      where: { id: parseInt(id) }
    });
    
    if (!message) {
      return NextResponse.json({ error: 'الرسالة غير موجودة' }, { status: 404 });
    }
    
    return NextResponse.json(message);
  } catch (error) {
    console.error('Error fetching message:', error);
    return NextResponse.json({ error: 'فشل في جلب الرسالة' }, { status: 500 });
  }
}

// PUT - تحديث رسالة (قراءة/رد)
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    const message = await prisma.message.update({
      where: { id: parseInt(id) },
      data: {
        read: body.read !== undefined ? body.read : undefined,
        replied: body.replied !== undefined ? body.replied : undefined,
      }
    });
    
    return NextResponse.json(message);
  } catch (error) {
    console.error('Error updating message:', error);
    return NextResponse.json({ error: 'فشل في تحديث الرسالة' }, { status: 500 });
  }
}

// DELETE - حذف رسالة
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.message.delete({
      where: { id: parseInt(id) }
    });
    
    return NextResponse.json({ message: 'تم حذف الرسالة بنجاح' });
  } catch (error) {
    console.error('Error deleting message:', error);
    return NextResponse.json({ error: 'فشل في حذف الرسالة' }, { status: 500 });
  }
}
