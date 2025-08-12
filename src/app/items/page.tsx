import ItemList from "../../components/ItemList";
import ItemForm from "../../components/ItemForm";

export default function ItemsPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Menu Items</h2>
      <ItemForm />
      <ItemList />
    </div>
  );
}
