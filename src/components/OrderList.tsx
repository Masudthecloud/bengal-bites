"use client";
import { useEffect, useState } from "react";
import OrderTable from "./OrderTable";

export default function OrderList({ refresh }: { refresh?: boolean }) {
  const [orders, setOrders] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchOrders = async () => {
    setLoading(true);
    const res = await fetch("/api/orders");
    const data = await res.json();
    setOrders(data);
    setLoading(false);
  };

  useEffect(() => {
    fetchOrders();
  }, [refresh]);

  return (
    <div className="mt-8">
      <h3 className="text-lg font-semibold mb-4">Order History</h3>
      {loading ? (
        <div className="text-center text-gray-500">Loading orders...</div>
      ) : (
        <OrderTable orders={orders} />
      )}
    </div>
  );
}
