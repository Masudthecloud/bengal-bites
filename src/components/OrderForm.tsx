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

export default function OrderForm({ onOrderCreated }: { onOrderCreated?: () => void }) {
  const [items, setItems] = useState([{ itemId: 1, quantity: 1 }]);
  const [menuItems, setMenuItems] = useState<{ id: number; name: string; price: number }[]>([]);
  const [customerName, setCustomerName] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("/api/items")
      .then((res) => res.json())
      .then((data) => setMenuItems(data));
  }, []);

  const handleItemChange = (idx: number, field: "itemId" | "quantity", value: number) => {
    setItems(items => items.map((item, i) => i === idx ? { ...item, [field]: value } : item));
  };

  const addItemRow = () => {
    setItems([...items, { itemId: menuItems[0]?.id || 1, quantity: 1 }]);
  };

  const removeItemRow = (idx: number) => {
    setItems(items => items.filter((_, i) => i !== idx));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const result = OrderSchema.safeParse({ items });
    if (!result.success || !customerName || !paymentMethod) {
      toast.error("Invalid order data");
      return;
    }
    // Calculate prices from menuItems
    const itemsWithPrice = items.map(item => {
      const menuItem = menuItems.find(mi => mi.id === item.itemId);
      return {
        itemId: item.itemId,
        quantity: item.quantity,
        price: menuItem ? menuItem.price * item.quantity : 0,
      };
    });
    setLoading(true);
    try {
      const res = await fetch("/api/orders", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: itemsWithPrice, customerName, paymentMethod }),
      });
      if (!res.ok) throw new Error("Failed to create order");
      toast.success("Order created!");
      setItems([{ itemId: menuItems[0]?.id || 1, quantity: 1 }]);
      setCustomerName("");
      setPaymentMethod("");
      if (onOrderCreated) onOrderCreated();
    } catch (err) {
      toast.error("Error creating order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-[#f3f5f1] rounded-2xl shadow-xl p-8 mb-10 max-w-lg mx-auto border border-[#d4e9e2]">
      <h3 className="text-2xl font-bold mb-6 text-[#00704A] font-sans">Create Order</h3>
      <div className="flex flex-col gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Customer Name</label>
          <input
            type="text"
            value={customerName}
            onChange={e => setCustomerName(e.target.value)}
            className="border border-[#d4e9e2] p-3 rounded-full w-full focus:ring focus:ring-[#00704A] bg-white text-[#00704A] font-semibold"
            placeholder="Customer Name"
            required
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Payment Method</label>
          <select
            value={paymentMethod}
            onChange={e => setPaymentMethod(e.target.value)}
            className="border border-[#d4e9e2] p-3 rounded-full w-full focus:ring focus:ring-[#00704A] bg-white text-[#00704A] font-semibold"
            required
          >
            <option value="">Select Payment Method</option>
            <option value="Cash">Cash</option>
            <option value="Card">Card</option>
            <option value="Online">Online</option>
            <option value="Other">Other</option>
          </select>
        </div>
        {items.map((item, idx) => {
          const menuItem = menuItems.find(mi => mi.id === item.itemId);
          return (
            <div key={idx} className="flex gap-4 items-end">
              <div className="w-1/2">
                <label className="block text-sm font-medium text-[#00704A] mb-1">Menu Item</label>
                <select
                  value={item.itemId}
                  onChange={e => handleItemChange(idx, "itemId", Number(e.target.value))}
                  className="border border-[#d4e9e2] p-3 rounded-full w-full focus:ring focus:ring-[#00704A] bg-white text-[#00704A] font-semibold"
                >
                  {menuItems.map((mi) => (
                    <option key={mi.id} value={mi.id}>
                      {mi.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="w-1/4">
                <label className="block text-sm font-medium text-[#00704A] mb-1">Quantity</label>
                <input
                  type="number"
                  min={1}
                  value={item.quantity}
                  onChange={e => handleItemChange(idx, "quantity", Number(e.target.value))}
                  className="border border-[#d4e9e2] p-3 rounded-full w-full focus:ring focus:ring-[#00704A] bg-white text-[#00704A] font-semibold"
                  placeholder="Quantity"
                />
              </div>
              <div className="w-1/4">
                <label className="block text-sm font-medium text-[#00704A] mb-1">Price</label>
                <div className="border border-[#d4e9e2] p-3 rounded-full w-full bg-[#d4e9e2] text-[#00704A] font-semibold">
                  {menuItem ? `$${(menuItem.price * item.quantity).toFixed(2)}` : "$0.00"}
                </div>
              </div>
              {items.length > 1 && (
                <button type="button" onClick={() => removeItemRow(idx)} className="ml-2 text-red-600 hover:text-red-800 text-lg font-bold">&times;</button>
              )}
            </div>
          );
        })}
  <button type="button" onClick={addItemRow} className="bg-[#00704A] hover:bg-[#005c3c] text-white px-4 py-2 rounded-full font-semibold shadow-md transition w-full">+ Add Another Item</button>
      </div>
      <button
        type="submit"
        className={`bg-[#00704A] hover:bg-[#005c3c] text-white px-6 py-3 rounded-full font-semibold shadow-md transition w-full ${loading ? 'opacity-60 cursor-not-allowed' : ''}`}
        disabled={loading}
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8z"/></svg>
            Creating...
          </span>
        ) : "Create Order"}
      </button>
    </form>
  );
}
