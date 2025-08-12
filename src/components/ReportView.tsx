import { prisma } from "../lib/db";

export default async function ReportView() {
  const orders = await prisma.order.findMany({ include: { items: { include: { item: true } } } });
  const expenses = await prisma.expense.findMany();

  // Calculate totals
  const revenue = orders.reduce((sum, o) => sum + o.total, 0);
  const expenseTotal = expenses.reduce((sum, e) => sum + e.amount, 0);
  const profit = revenue - expenseTotal;

  return (
    <div className="max-w-4xl mx-auto mt-8">
      <h2 className="text-2xl font-bold mb-6 text-[#1e3932]">Business Report</h2>
      <div className="mb-8 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#f1f8f6] rounded-xl shadow p-6">
          <div className="text-sm text-[#6c757d] mb-2">Total Revenue</div>
          <div className="text-2xl font-bold text-[#00754a]">${revenue.toFixed(2)}</div>
        </div>
        <div className="bg-[#f1f8f6] rounded-xl shadow p-6">
          <div className="text-sm text-[#6c757d] mb-2">Total Expenses</div>
          <div className="text-2xl font-bold text-[#d62e2e]">${expenseTotal.toFixed(2)}</div>
        </div>
        <div className="bg-[#f1f8f6] rounded-xl shadow p-6">
          <div className="text-sm text-[#6c757d] mb-2">Profit</div>
          <div className="text-2xl font-bold text-[#005f73]">${profit.toFixed(2)}</div>
        </div>
      </div>
      <h3 className="text-lg font-semibold mb-4 text-[#1e3932]">Orders</h3>
      <table className="min-w-full bg-[#f1f8f6] rounded shadow border border-[#e5e7eb] mb-8">
        <thead className="bg-[#e5ecea]">
          <tr>
            <th className="p-3 text-left text-[#1e3932]">Order ID</th>
            <th className="p-3 text-left text-[#1e3932]">Date</th>
            <th className="p-3 text-left text-[#1e3932]">Items</th>
            <th className="p-3 text-left text-[#1e3932]">Total</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr key={order.id} className="hover:bg-[#e5ecea] transition">
              <td className="p-3">{order.id}</td>
              <td className="p-3">{new Date(order.createdAt).toLocaleString()}</td>
              <td className="p-3">
                <ul className="list-disc pl-4">
                  {order.items.map((oi) => (
                    <li key={oi.id}>{oi.item.name} x{oi.quantity}</li>
                  ))}
                </ul>
              </td>
              <td className="p-3 font-semibold">${order.total.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <h3 className="text-lg font-semibold mb-4 text-[#1e3932]">Expenses</h3>
      <table className="min-w-full bg-[#f1f8f6] rounded shadow border border-[#e5e7eb]">
        <thead className="bg-[#e5ecea]">
          <tr>
            <th className="p-3 text-left text-[#1e3932]">Expense</th>
            <th className="p-3 text-left text-[#1e3932]">Amount</th>
            <th className="p-3 text-left text-[#1e3932]">Date</th>
          </tr>
        </thead>
        <tbody>
          {expenses.map((expense) => (
            <tr key={expense.id} className="hover:bg-[#e5ecea] transition">
              <td className="p-3">{expense.name}</td>
              <td className="p-3 text-[#d62e2e] font-semibold">${expense.amount.toFixed(2)}</td>
              <td className="p-3">{new Date(expense.createdAt).toLocaleString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
