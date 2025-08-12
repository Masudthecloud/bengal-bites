"use client";
import { useState } from "react";
import toast from "react-hot-toast";
import { z } from "zod";

const ExpenseSchema = z.object({
  name: z.string().min(2),
  amount: z.number().min(0.01),
});

export default function ExpenseForm() {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = ExpenseSchema.safeParse({ name, amount: Number(amount) });
    if (!result.success) {
      toast.error("Invalid expense data");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch("/api/expenses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, amount: Number(amount) }),
      });
      if (!res.ok) throw new Error("Failed to add expense");
      toast.success("Expense added!");
      setName("");
      setAmount("");
    } catch (err) {
      toast.error("Error adding expense");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-[#f3f5f1] rounded-2xl shadow-xl p-8 max-w-lg mx-auto mb-10 border border-[#d4e9e2]">
      <h3 className="text-2xl font-bold mb-6 text-[#00704A] font-sans">Add Expense</h3>
      <div className="flex flex-col gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium text-[#1e3932] mb-1">Name</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border border-[#d4e9e2] p-3 rounded-full w-full focus:ring focus:ring-[#00704A] bg-white text-[#00704A] font-semibold placeholder:text-[#6c757d]"
            placeholder="Expense name"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-[#1e3932] mb-1">Amount</label>
          <input
            type="number"
            min={0.01}
            step={0.01}
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="border border-[#d4e9e2] p-3 rounded-full w-full focus:ring focus:ring-[#00704A] bg-white text-[#00704A] font-semibold placeholder:text-[#6c757d]"
            placeholder="Amount"
            required
          />
        </div>
      </div>
      <button
        type="submit"
        className={`bg-[#00704A] hover:bg-[#005c3c] text-white px-6 py-3 rounded-full font-semibold shadow-md transition w-full ${loading ? 'opacity-60 cursor-not-allowed' : ''}`}
        disabled={loading}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>
            Adding...
          </span>
        ) : "Add Expense"}
      </button>
    </form>
  );
}
