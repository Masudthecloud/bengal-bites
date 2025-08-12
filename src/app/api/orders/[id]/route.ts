export async function GET(req: NextRequest, { params }: { params: { id: string } }) {
  const orderId = Number(params.id);
  try {
    const order = await prisma.order.findUnique({
      where: { id: orderId },
      include: { items: { include: { item: true } } },
    });
    if (!order) {
      return NextResponse.json({ error: "Order not found" }, { status: 404 });
    }
    return NextResponse.json(order);
  } catch (err) {
    return NextResponse.json({ error: "Fetch failed", details: err }, { status: 500 });
  }
}
import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../lib/db";
import { z } from "zod";

const EditOrderSchema = z.object({
  items: z.array(
    z.object({
      itemId: z.number(),
      quantity: z.number().min(1),
    })
  ),
});

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const orderId = Number(params.id);
  try {
    await prisma.orderItem.deleteMany({ where: { orderId } });
    await prisma.order.delete({ where: { id: orderId } });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Delete failed", details: err }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const orderId = Number(params.id);
  const body = await req.json();
  const parsed = EditOrderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid data", details: parsed.error }, { status: 400 });
  }
  const { items } = parsed.data;
  // Calculate new total
  let total = 0;
  for (const { itemId, quantity } of items) {
    const item = await prisma.item.findUnique({ where: { id: itemId } });
    if (!item) return NextResponse.json({ error: `Item ${itemId} not found` }, { status: 404 });
    total += item.price * quantity;
  }
  try {
    // Remove old items, add new ones
    await prisma.orderItem.deleteMany({ where: { orderId } });
    const updatedOrder = await prisma.order.update({
      where: { id: orderId },
      data: {
        total,
        items: {
          create: items.map(({ itemId, quantity }) => ({ itemId, quantity })),
        },
      },
      include: { items: { include: { item: true } } },
    });
    return NextResponse.json(updatedOrder);
  } catch (err) {
    return NextResponse.json({ error: "Update failed", details: err }, { status: 500 });
  }
}
