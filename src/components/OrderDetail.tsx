import { prisma } from "../lib/db";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function OrderDetail({ orderId }: { orderId: number }) {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: { items: { include: { item: true } } },
  });
  if (!order) return notFound();

  return (
    <div className="bg-white rounded-xl shadow-lg p-8 max-w-xl mx-auto mt-10 border border-gray-100">
      <h2 className="text-3xl font-bold mb-6 text-blue-700">Order #{order.id}</h2>
      <div className="mb-4 text-gray-600 text-sm">Date: <span className="font-mono">{new Date(order.createdAt).toLocaleString()}</span></div>
      <div className="mb-6">
        <h3 className="font-semibold mb-3 text-lg">Items</h3>
        <ul className="list-disc pl-6 space-y-2">
          {order.items.map((oi) => (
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
        <Link href="/orders" className="bg-gray-200 hover:bg-gray-300 px-5 py-2 rounded font-semibold transition">Back</Link>
        <form action={`/api/orders/${order.id}`} method="DELETE">
          <button type="submit" className="bg-red-600 hover:bg-red-700 text-white px-5 py-2 rounded font-semibold transition">Delete</button>
        </form>
        <Link href={`/orders/${order.id}/edit`} className="bg-yellow-400 hover:bg-yellow-500 text-white px-5 py-2 rounded font-semibold transition">Edit</Link>
        <Link href={`/orders/${order.id}/receipt`} className="bg-green-600 hover:bg-green-700 text-white px-5 py-2 rounded font-semibold transition">Create Receipt</Link>
      </div>
    </div>
  );
}
