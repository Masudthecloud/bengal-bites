"use client";

export default function ReceiptClient({ order }: { order: any }) {
  return (
    <div className="bg-white rounded-xl shadow-lg p-8 max-w-xl mx-auto mt-10 border border-gray-100">
      <div className="mb-6 text-center">
        <h1 className="text-3xl font-extrabold text-blue-700 mb-2">Bengal Bites</h1>
        <div className="text-gray-700">Catering & Events</div>
        <div className="text-gray-500 text-sm">Phone: (555) 123-4567 | Email: info@bengalbites.com</div>
        <div className="text-gray-500 text-sm">123 Bengal Street, Dhaka, Bangladesh</div>
      </div>
      <h2 className="text-2xl font-bold mb-4 text-green-700">Receipt for Order #{order.id}</h2>
      <div className="mb-2 text-gray-600 text-sm">Date: <span className="font-mono">{new Date(order.createdAt).toLocaleString()}</span></div>
      <div className="mb-2 text-gray-600 text-sm">Customer: <span className="font-semibold">{order.customerName || "N/A"}</span></div>
      <div className="mb-2 text-gray-600 text-sm">Payment Method: <span className="font-semibold">{order.paymentMethod || "N/A"}</span></div>
      <div className="mb-6">
        <h3 className="font-semibold mb-3 text-lg">Items</h3>
        <ul className="list-disc pl-6 space-y-2">
          {order.items.map((oi: any) => (
            <li key={oi.id} className="flex justify-between items-center">
              <span className="font-medium">{oi.item.name}</span>
              <span className="text-gray-500">x{oi.quantity}</span>
              <span className="text-green-700 font-mono">${oi.item.price.toFixed(2)}</span>
            </li>
          ))}
        </ul>
      </div>
      <div className="mb-6 text-xl font-bold text-green-700">Total: ${order.total.toFixed(2)}</div>
      <div className="flex gap-3 mt-4">
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded font-semibold transition" onClick={() => window.print()}>Print / Save as PDF</button>
      </div>
    </div>
  );
}
