import { prisma } from "../lib/db";
import dynamic from "next/dynamic";
const ItemTable = dynamic(() => import("./ItemTable"), { ssr: false });

export default async function ItemList() {
  const items = await prisma.item.findMany({
    select: {
      id: true,
      name: true,
      price: true,
      minOrder: true,
      category: true,
    }
  });
  return (
    <div className="mt-8">
      <h3 className="text-lg font-semibold mb-4">Current Menu</h3>
      <ItemTable items={items} />
    </div>
  );
}
