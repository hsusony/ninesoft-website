import { NextRequest, NextResponse } from 'next/server';
import prisma from '@/lib/prisma';

// GET - جلب جميع طلبات الوكالة
export async function GET() {
  try {
    const agentRequests = await prisma.agentRequest.findMany({
      orderBy: { createdAt: 'desc' }
    });
    return NextResponse.json(agentRequests);
  } catch (error) {
    console.error('Error fetching agent requests:', error);
    return NextResponse.json({ error: 'فشل في جلب طلبات الوكالة' }, { status: 500 });
  }
}

// POST - إرسال طلب وكالة جديد
export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const agentRequest = await prisma.agentRequest.create({
      data: {
        email: body.email,
        region: body.region,
        fullName: body.fullName,
        phone: body.phone,
        governorate: body.governorate || null,
        district: body.district || null,
        country: body.country || null,
        companyName: body.companyName || null,
        address: body.address,
        cvFileName: body.cvFileName || null,
        notes: body.notes || null,
      }
    });
    
    return NextResponse.json(agentRequest, { status: 201 });
  } catch (error) {
    console.error('Error creating agent request:', error);
    return NextResponse.json({ error: 'فشل في إرسال طلب الوكالة' }, { status: 500 });
  }
}
