import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// PUT - تحديث مدة الزيارة
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    const visit = await prisma.visit.update({
      where: { id: parseInt(id) },
      data: {
        duration: body.duration,
      },
      select: { id: true, duration: true } // مسار عام: لا نعيد بيانات الزائر
    });
    
    return NextResponse.json(visit);
  } catch (error) {
    console.error('Error updating visit:', error);
    return NextResponse.json({ error: 'فشل في تحديث الزيارة' }, { status: 500 });
  }
}

// DELETE - حذف زيارة
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.visit.delete({
      where: { id: parseInt(id) }
    });
    
    return NextResponse.json({ message: 'تم حذف الزيارة بنجاح' });
  } catch (error) {
    console.error('Error deleting visit:', error);
    return NextResponse.json({ error: 'فشل في حذف الزيارة' }, { status: 500 });
  }
}
