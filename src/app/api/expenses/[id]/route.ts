import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../../lib/db";
import { z } from "zod";

const ExpenseSchema = z.object({
  name: z.string().min(2),
  amount: z.number().min(0.01),
});

export async function DELETE(req: NextRequest, { params }: { params: { id: string } }) {
  const expenseId = Number(params.id);
  try {
    await prisma.expense.delete({ where: { id: expenseId } });
    return NextResponse.json({ success: true });
  } catch (err) {
    return NextResponse.json({ error: "Delete failed", details: err }, { status: 500 });
  }
}

export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
  const expenseId = Number(params.id);
  const body = await req.json();
  const parsed = ExpenseSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid data", details: parsed.error }, { status: 400 });
  }
  const { name, amount } = parsed.data;
  try {
    const updatedExpense = await prisma.expense.update({
      where: { id: expenseId },
      data: { name, amount },
    });
    return NextResponse.json(updatedExpense);
  } catch (err) {
    return NextResponse.json({ error: "Update failed", details: err }, { status: 500 });
  }
}
