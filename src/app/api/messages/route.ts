import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET - جلب جميع الرسائل
export async function GET() {
  try {
    const messages = await prisma.message.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json(messages);
  } catch (error) {
    console.error('Error fetching messages:', error);
    return NextResponse.json({ error: 'فشل في جلب الرسائل' }, { status: 500 });
  }
}

// POST - إرسال رسالة جديدة
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const message = await prisma.message.create({
      data: {
        name: body.name,
        email: body.email,
        phone: body.phone,
        subject: body.subject,
        message: body.message,
      }
    });
    
    return NextResponse.json(message, { status: 201 });
  } catch (error) {
    console.error('Error creating message:', error);
    return NextResponse.json({ error: 'فشل في إرسال الرسالة' }, { status: 500 });
  }
}
