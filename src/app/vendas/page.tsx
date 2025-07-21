import SellFilterForm from "@/components/SellFilterForm";
import KanbanBoard from "@/components/Kanban";

export default function VendasPage() {
  return (
    <div className="max-w-10xl mx-auto px-2 py-2">
      <h1 className="text-2xl font-bold mb-4">Vendas</h1>
      <SellFilterForm />
      {/* <SellTable /> */}
      <KanbanBoard />
    </div>
  );
}
