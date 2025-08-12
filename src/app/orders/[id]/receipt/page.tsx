
import { prisma } from "lib/db";
import { notFound } from "next/navigation";
import dynamic from "next/dynamic";

const ReceiptClient = dynamic(() => import("components/ReceiptClient"), { ssr: false });

export default async function ReceiptPage({ params }: { params: { id: string } }) {
  const order = await prisma.order.findUnique({
    where: { id: Number(params.id) },
    include: { items: { include: { item: true } } },
  });
  if (!order) return notFound();

  return <ReceiptClient order={order} />;
}
