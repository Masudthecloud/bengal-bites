"use client";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { z } from "zod";

const OrderSchema = z.object({
  items: z.array(
    z.object({
      itemId: z.number(),
      quantity: z.number().min(1),
    })
  ).min(1),
});

export default function EditOrderForm({ orderId }: { orderId: number }) {
  const [menuItems, setMenuItems] = useState<{ id: number; name: string; price: number }[]>([]);
  const [items, setItems] = useState<{ itemId: number; quantity: number }[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/items")
      .then((res) => res.json())
      .then((data) => setMenuItems(data));
    fetch(`/api/orders/${orderId}`)
      .then((res) => res.json())
      .then((order) => {
        setItems(order.items.map((oi: any) => ({ itemId: oi.itemId, quantity: oi.quantity })));
      });
  }, [orderId]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = OrderSchema.safeParse({ items });
    if (!result.success) {
      toast.error("Invalid order data");
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/orders/${orderId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items }),
      });
      if (!res.ok) throw new Error("Failed to update order");
      toast.success("Order updated!");
    } catch (err) {
      toast.error("Error updating order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg p-6 max-w-lg mx-auto mt-10">
      <h3 className="text-xl font-bold mb-4 text-yellow-700">Edit Order</h3>
      <div className="flex flex-col md:flex-row gap-4 mb-4 items-center">
        <div className="w-full md:w-2/3">
          <label className="block text-sm font-medium text-gray-700 mb-1">Menu Item</label>
          <select
            value={items[0]?.itemId || ""}
            onChange={(e) => setItems([{ ...items[0], itemId: Number(e.target.value) }])}
            className="border p-2 rounded w-full focus:ring focus:ring-yellow-200"
          >
            {menuItems.map((item) => (
              <option key={item.id} value={item.id}>
                {item.name} (${item.price})
              </option>
            ))}
          </select>
        </div>
        <div className="w-full md:w-1/3">
          <label className="block text-sm font-medium text-gray-700 mb-1">Quantity</label>
          <input
            type="number"
            min={1}
            value={items[0]?.quantity || 1}
            onChange={(e) => setItems([{ ...items[0], quantity: Number(e.target.value) }])}
            className="border p-2 rounded w-full focus:ring focus:ring-yellow-200"
            placeholder="Quantity"
          />
        </div>
      </div>
      <button
        type="submit"
        className={`bg-yellow-500 hover:bg-yellow-600 text-white px-6 py-2 rounded font-semibold transition w-full ${loading ? 'opacity-60 cursor-not-allowed' : ''}`}
        disabled={loading}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>
            Updating...
          </span>
        ) : "Update Order"}
      </button>
    </form>
  );
}
