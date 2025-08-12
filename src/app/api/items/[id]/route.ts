import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../lib/db";
import { z } from "zod";

const ItemSchema = z.object({
  name: z.string().min(2),
  price: z.number().min(0.01),
});

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const itemId = Number(params.id);
  try {
    await prisma.item.delete({ where: { id: itemId } });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Delete failed", details: err }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const itemId = Number(params.id);
  const body = await req.json();
  const parsed = ItemSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid data", details: parsed.error }, { status: 400 });
  }
  const { name, price } = parsed.data;
  try {
    const updatedItem = await prisma.item.update({
      where: { id: itemId },
      data: { name, price },
    });
    return NextResponse.json(updatedItem);
  } catch (err) {
    return NextResponse.json({ error: "Update failed", details: err }, { status: 500 });
  }
}
