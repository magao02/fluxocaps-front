import { Card, CardHeader } from "@heroui/card";

import KanbanCard from "./card";

import { Sell } from "@/types/sell";

type Props = {
  title: string;
  items: Sell[]; // antes era taskIds + tasks separadas
  color: { bg: string; border: string; text: string };
};

const KanbanColumn = ({ title, items, color }: Props) => {
  return (
    <Card className={`w-72 min-w-72 ${color.bg} ${color.border} border`}>
      <CardHeader
        className={`bg-white text-sm font-bold uppercase border-b px-4 py-2 ${color.text}`}
      >
        {title}
      </CardHeader>
      <div className="flex flex-col gap-2 p-2">
        {items.map((venda) => (
          <KanbanCard
            key={venda.id}
            borderColor={color.border}
            cliente={venda.cliente}
            date={venda.date}
            id={venda.id}
            paymentStatus={venda.paymentStatus}
            pedido={venda.pedido}
            price={venda.price}
            title={venda.pedido}
          />
        ))}
      </div>
    </Card>
  );
};

export default KanbanColumn;
