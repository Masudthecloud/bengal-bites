import ExpenseList from "../../components/ExpenseList";
import ExpenseForm from "../../components/ExpenseForm";

export default function ExpensesPage() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Expenses</h2>
      <ExpenseForm />
      <ExpenseList />
    </div>
  );
}
