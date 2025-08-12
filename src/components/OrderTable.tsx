"use client";
import Link from "next/link";

export default function OrderTable({ orders }: { orders: any[] }) {
  return (
    <div className="overflow-x-auto">
      <table className="min-w-full bg-[#f3f5f1] rounded-2xl shadow-xl border border-[#d4e9e2]">
        <thead className="bg-[#d4e9e2]">
          <tr>
            <th className="p-4 text-left font-semibold text-[#00704A]">ID</th>
            <th className="p-4 text-left font-semibold text-[#00704A]">Date</th>
            <th className="p-4 text-left font-semibold text-[#00704A]">Items</th>
            <th className="p-4 text-left font-semibold text-[#00704A]">Total</th>
            <th className="p-4 text-left font-semibold text-[#00704A]">Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.length === 0 ? (
            <tr>
              <td colSpan={5} className="p-6 text-center text-gray-500">No orders yet.</td>
            </tr>
          ) : (
            orders.map((order) => (
              <tr key={order.id} className="hover:bg-[#eaf1ed] transition rounded-xl">
                <td className="p-4 font-mono text-[#00704A]">{order.id}</td>
                <td className="p-4" title={order.createdAt}>{new Date(order.createdAt).toLocaleString()}</td>
                <td className="p-4">
                  <ul className="list-disc pl-4">
                    {order.items.map((oi: any) => (
                      <li key={oi.id} className="text-sm text-[#00704A]" title={`Price: $${oi.item.price}`}>{oi.item.name} <span className="text-gray-500">x{oi.quantity}</span></li>
                    ))}
                  </ul>
                </td>
                <td className="p-4 font-semibold text-[#00704A]">${order.total.toFixed(2)}</td>
                <td className="p-4 flex gap-2">
                  <Link href={`/orders/${order.id}`} className="bg-[#00704A] hover:bg-[#005c3c] text-white px-4 py-2 rounded-full font-semibold shadow-md transition text-sm" title="View details">View</Link>
                  <Link href={`/orders/${order.id}/edit`} className="bg-[#d4e9e2] hover:bg-[#b2d8c7] text-[#00704A] px-4 py-2 rounded-full font-semibold shadow-md transition text-sm" title="Edit order">Edit</Link>
                  <button
                    type="button"
                    className="bg-[#e53935] hover:bg-[#b71c1c] text-white px-4 py-2 rounded-full font-semibold shadow-md transition text-sm"
                    onClick={async () => {
                      if (confirm('Are you sure you want to delete this order?')) {
                        await fetch(`/api/orders/${order.id}`, { method: 'DELETE' });
                        window.location.reload();
                      }
                    }}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
