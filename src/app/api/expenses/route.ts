import { NextRequest, NextResponse } from "next/server";
import { prisma } from "../../../lib/db";
import { z } from "zod";

const ExpenseSchema = z.object({
  name: z.string().min(2),
  amount: z.number().min(0.01),
});

export async function GET() {
  const expenses = await prisma.expense.findMany({ orderBy: { createdAt: "desc" } });
  return NextResponse.json(expenses);
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const parsed = ExpenseSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ error: "Invalid data", details: parsed.error }, { status: 400 });
    }
    const { name, amount } = parsed.data;
    const expense = await prisma.expense.create({ data: { name, amount } });
    return NextResponse.json(expense);
  } catch (err) {
    return NextResponse.json({ error: "Server error", details: err }, { status: 500 });
  }
}
