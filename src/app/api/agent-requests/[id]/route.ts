import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET - جلب طلب وكالة واحد
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const agentRequest = await prisma.agentRequest.findUnique({
      where: { id: parseInt(id) }
    });
    
    if (!agentRequest) {
      return NextResponse.json({ error: 'طلب الوكالة غير موجود' }, { status: 404 });
    }
    
    return NextResponse.json(agentRequest);
  } catch (error) {
    console.error('Error fetching agent request:', error);
    return NextResponse.json({ error: 'فشل في جلب طلب الوكالة' }, { status: 500 });
  }
}

// PUT - تحديث طلب وكالة
export async function PUT(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = await request.json();
    
    const agentRequest = await prisma.agentRequest.update({
      where: { id: parseInt(id) },
      data: {
        status: body.status,
        read: body.read !== undefined ? body.read : undefined,
      }
    });
    
    return NextResponse.json(agentRequest);
  } catch (error) {
    console.error('Error updating agent request:', error);
    return NextResponse.json({ error: 'فشل في تحديث طلب الوكالة' }, { status: 500 });
  }
}

// DELETE - حذف طلب وكالة
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    await prisma.agentRequest.delete({
      where: { id: parseInt(id) }
    });
    
    return NextResponse.json({ message: 'تم حذف طلب الوكالة بنجاح' });
  } catch (error) {
    console.error('Error deleting agent request:', error);
    return NextResponse.json({ error: 'فشل في حذف طلب الوكالة' }, { status: 500 });
  }
}
