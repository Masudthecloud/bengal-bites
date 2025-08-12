"use client";
import { useState } from "react";

export default function ExpenseTable({ expenses }: { expenses: any[] }) {
  const [loadingId, setLoadingId] = useState<number | null>(null);

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this expense?")) return;
    setLoadingId(id);
    await fetch(`/api/expenses/${id}`, { method: "DELETE" });
    window.location.reload();
  };

  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-[#f3f5f1] rounded-2xl shadow-xl border border-[#d4e9e2]">
        <thead className="bg-[#d4e9e2]">
          <tr>
            <th className="p-4 text-left font-semibold text-[#00704A]">Name</th>
            <th className="p-4 text-left font-semibold text-[#00704A]">Amount</th>
            <th className="p-4 text-left font-semibold text-[#00704A]">Date</th>
            <th className="p-4 text-left font-semibold text-[#00704A]">Actions</th>
          </tr>
        </thead>
        <tbody>
          {expenses.length === 0 ? (
            <tr>
              <td colSpan={4} className="p-6 text-center text-gray-500">No expenses yet.</td>
            </tr>
          ) : (
            expenses.map((expense: any) => (
              <tr key={expense.id} className="hover:bg-[#eaf1ed] transition rounded-xl">
                <td className="p-4 font-medium text-[#00704A]">{expense.name}</td>
                <td className="p-4 text-[#00704A] font-mono">${expense.amount.toFixed(2)}</td>
                <td className="p-4 font-mono">{new Date(expense.createdAt).toLocaleString()}</td>
                <td className="p-4 flex gap-2">
                  <button
                    className="bg-[#e53935] hover:bg-[#b71c1c] text-white px-4 py-2 rounded-full font-semibold shadow-md transition text-sm"
                    disabled={loadingId === expense.id}
                    onClick={() => handleDelete(expense.id)}
                  >
                    {loadingId === expense.id ? "Deleting..." : "Delete"}
                  </button>
                  <a href={`/expenses/${expense.id}/edit`} className="bg-[#d4e9e2] hover:bg-[#b2d8c7] text-[#00704A] px-4 py-2 rounded-full font-semibold shadow-md transition text-sm">Edit</a>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
