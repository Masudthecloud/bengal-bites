"use client";
import Link from "next/link";
import { useState } from "react";

export default function ItemTable({ items }: { items: any[] }) {
  const [loadingId, setLoadingId] = useState<number | null>(null);
  // Group items by category
  const categories = Array.from(new Set(items.map((item: any) => item.category)));

  const handleDelete = async (id: number) => {
    if (!confirm("Delete this item?")) return;
    setLoadingId(id);
    await fetch(`/api/items/${id}`, { method: "DELETE" });
    window.location.reload();
  };

  return (
    <div>
      {categories.map(category => (
        <div key={category} className="mb-8">
          <h4 className="text-2xl font-bold text-[#00704A] mb-6 font-sans">{category}</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.filter((item: any) => item.category === category).map((item: any) => (
              <div key={item.id} className="bg-[#f3f5f1] rounded-2xl shadow-xl p-8 flex flex-col gap-3 border border-[#d4e9e2]">
                <div className="text-2xl font-bold text-[#00704A] font-sans">{item.name}</div>
                <div className="text-lg text-[#00704A] font-mono">${item.price.toFixed(2)}</div>
                <div className="text-sm text-[#3c3c3c]">Min order: <span className="font-semibold">{item.minOrder}</span></div>
                <div className="flex gap-2 mt-2">
                  <Link href={`/items/${item.id}/edit`} className="bg-[#d4e9e2] hover:bg-[#b2d8c7] text-[#00704A] px-4 py-2 rounded-full font-semibold shadow-md transition text-sm">Edit</Link>
                  <button
                    className="bg-[#e53935] hover:bg-[#b71c1c] text-white px-4 py-2 rounded-full font-semibold shadow-md transition text-sm"
                    disabled={loadingId === item.id}
                    onClick={() => handleDelete(item.id)}
                  >
                    {loadingId === item.id ? "Deleting..." : "Delete"}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
      {items.length === 0 && (
        <div className="col-span-full text-center text-gray-500">No items yet.</div>
      )}
    </div>
  );
}
