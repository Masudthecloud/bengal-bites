import { prisma } from "../lib/db";
import dynamic from "next/dynamic";
const ExpenseTable = dynamic(() => import("./ExpenseTable"), { ssr: false });

export default async function ExpenseList() {
  const expenses = await prisma.expense.findMany({ orderBy: { createdAt: "desc" } });
  return (
    <div className="mt-8">
      <h3 className="text-lg font-semibold mb-4">Expense History</h3>
      <ExpenseTable expenses={expenses} />
    </div>
  );
}
