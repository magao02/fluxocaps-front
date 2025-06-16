import ProductFilterForm from "@/components/ProductFilterForm";
import ProductTable from "@/components/ProductTable";

export default function ProdutosPage() {
  return (
    <div className="max-w-6xl mx-auto px-2 py-2">
      <h1 className="text-2xl font-bold mb-4">Produtos</h1>
      <ProductFilterForm />
      <ProductTable />
    </div>
  );
}
