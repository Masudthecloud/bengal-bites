import { prisma } from "../lib/db";
import { Item, Order, Expense } from "../lib/types";
import KPICard from "./KPICard";

// Server Component: Fetch KPIs from DB
export default async function Dashboard() {
  // Fetch KPIs
  const orders = await prisma.order.findMany({ include: { items: true } });
  const expenses = await prisma.expense.findMany();

  const revenue = orders.reduce((sum, o) => sum + o.total, 0);
  const expenseTotal = expenses.reduce((sum, e) => sum + e.amount, 0);
  const profit = revenue - expenseTotal;

  return (
    <section className="bg-[#f3f5f1] min-h-[80vh] rounded-3xl shadow-xl p-12 flex flex-col items-center justify-center">
      <div className="mb-10 text-center">
        <img src="/logo.png" alt="Bengal Bites Logo" className="mx-auto mb-6 w-24 h-24 rounded-full shadow-lg border-4 border-[#00704A]" />
        <h1 className="text-5xl font-extrabold text-[#00704A] mb-2 tracking-tight font-sans">Bengal Bites</h1>
        <p className="text-xl text-[#3c3c3c] mb-6 font-light">Catering Business Management</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12 w-full max-w-4xl">
        <KPICard label="Orders" value={orders.length} />
        <KPICard label="Revenue" value={revenue} prefix="$" />
        <KPICard label="Expenses" value={expenseTotal} prefix="$" />
        <KPICard label="Profit" value={profit} prefix="$" />
      </div>
      {/* Remove duplicate nav buttons, use sidebar instead */}
    </section>
  );
}
