import { Card, CardHeader } from "@heroui/card";

import KanbanCard from "./card";

import { Sell } from "@/types/sell";

type Props = {
  title: string;
  items: Sell[]; // antes era taskIds + tasks separadas
};

const KanbanColumn = ({ title, items }: Props) => {
  return (
    <Card className="w-72 min-w-72 bg-gray-100">
      <CardHeader className="bg-gray-200 text-sm font-bold uppercase">
        {title}
      </CardHeader>
      <div className="flex flex-col gap-2 p-2">
        {items.map((venda) => (
          <KanbanCard key={venda.id} id={venda.id} title={venda.pedido} />
        ))}
      </div>
    </Card>
  );
};

export default KanbanColumn;
