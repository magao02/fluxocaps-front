import SellTable from "@/components/SellTable";
import SellFilterForm from "@/components/SellFilterForm";

export default function AdminLoginPage() {
  return (
    <div className="max-w-6xl mx-auto px-2 py-2">
      <h1 className="text-2xl font-bold mb-4">Vendas</h1>
      <SellFilterForm />
      <SellTable />
    </div>
  );
}
