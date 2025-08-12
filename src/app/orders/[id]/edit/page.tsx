import EditOrderForm from "../../../../components/EditOrderForm";

export default function EditOrderPage({ params }: { params: { id: string } }) {
  return <EditOrderForm orderId={Number(params.id)} />;
}
