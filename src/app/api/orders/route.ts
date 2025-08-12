import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../lib/db";
import { z } from "zod";

const OrderSchema = z.object({
  items: z.array(
    z.object({
      itemId: z.number(),
      quantity: z.number().min(1),
    })
  ),
});

export async function GET() {
  const orders = await prisma.order.findMany({
    include: { items: { include: { item: true } } },
    orderBy: { createdAt: "desc" },
  });
  return NextResponse.json(orders);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = OrderSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid data", details: parsed.error }, { status: 400 });
    }
    const { items } = parsed.data;
    const { customerName, paymentMethod } = body;
    // Calculate total
    let total = 0;
    for (const { itemId, quantity } of items) {
      const item = await prisma.item.findUnique({ where: { id: itemId } });
      if (!item) return NextResponse.json({ error: `Item ${itemId} not found` }, { status: 404 });
      total += item.price * quantity;
    }
    // Create order
    const order = await prisma.order.create({
      data: {
        total,
        customerName: customerName || undefined,
        paymentMethod: paymentMethod || undefined,
        items: {
          create: items.map(({ itemId, quantity }) => ({ itemId, quantity })),
        },
      },
      include: { items: { include: { item: true } } },
    });
    return NextResponse.json(order);
  } catch (err) {
    return NextResponse.json({ error: "Server error", details: err }, { status: 500 });
  }
}
