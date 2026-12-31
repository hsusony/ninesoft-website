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

const MAX_QUANTITY = 1000;

const isText = (value: unknown): value is string => typeof value === 'string' && value.trim() !== '';

const badRequest = (error: string) => NextResponse.json({ error }, { status: 400 });

// POST - إنشاء طلب جديد
export async function POST(request: NextRequest) {
  try {
    const body = await request.json().catch(() => null);

    if (!isText(body?.customerName) || !isText(body?.customerPhone)) {
      return badRequest('الاسم ورقم الهاتف مطلوبان');
    }
    const customerEmail = isText(body.customerEmail) ? body.customerEmail.trim() : ''; // اختياري

    const requested: { productId: number; quantity: number }[] = Array.isArray(body.items) ? body.items : [];
    const validItems = requested.length > 0 && requested.every((item) =>
      Number.isInteger(item?.productId) &&
      Number.isInteger(item?.quantity) && item.quantity >= 1 && item.quantity <= MAX_QUANTITY
    );
    if (!validItems) return badRequest('عناصر الطلب غير صالحة');

    // الأسعار والأسماء من قاعدة البيانات، وليس مما يرسله المتصفح
    const products = await prisma.product.findMany({
      where: { id: { in: requested.map((item) => item.productId) } }
    });
    const productsById = new Map(products.map((product) => [product.id, product]));
    if (requested.some((item) => !productsById.has(item.productId))) {
      return badRequest('أحد المنتجات غير موجود');
    }

    const items = requested.map((item) => {
      const product = productsById.get(item.productId)!;
      return { productId: product.id, productName: product.name, quantity: item.quantity, price: product.price };
    });
    const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

    const order = await prisma.$transaction(async (tx) => {
      // سجل العميل يعتمد على البريد، فالطلب بدون بريد يُحفظ بدون ربط
      const customer = customerEmail ? await tx.customer.upsert({
        where: { email: customerEmail },
        create: {
          name: body.customerName,
          email: customerEmail,
          phone: body.customerPhone,
          ordersCount: 1,
          totalSpent: total,
        },
        update: { ordersCount: { increment: 1 }, totalSpent: { increment: total } }
      }) : null;

      // لا نعيد سجل العميل في الرد لأن هذا المسار عام
      return tx.order.create({
        data: {
          customerName: body.customerName,
          customerEmail,
          customerPhone: body.customerPhone,
          total,
          notes: isText(body.notes) ? body.notes : null,
          customerId: customer?.id,
          items: { create: items }
        },
        include: { items: true }
      });
    });

    return NextResponse.json(order, { status: 201 });
  } catch (error) {
    console.error('Error creating order:', error);
    return NextResponse.json({ error: 'فشل في إنشاء الطلب' }, { status: 500 });
  }
}
