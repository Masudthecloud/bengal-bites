"use client";
import { useState } from "react";
import OrderList from "../../components/OrderList";
import OrderForm from "../../components/OrderForm";

export default function OrdersPage() {
  const [refresh, setRefresh] = useState(false);
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Orders</h2>
      <OrderForm onOrderCreated={() => setRefresh(r => !r)} />
      <OrderList refresh={refresh} />
    </div>
  );
}
