import { Card } from "@heroui/card";
import { User, Calendar, Clock } from "lucide-react";
import { Chip } from "@heroui/chip";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { format } from "date-fns";

import { PaymentStatus } from "@/types/sell";

type Props = {
  id: string;
  title: string;
  borderColor?: string;
  pedido: string;
  cliente: string;
  price: number;
  date: Date;
  paymentStatus: PaymentStatus;
};

// Labels legíveis para tooltip

const getChipData = (
  status: PaymentStatus
): {
  label: string;
  color: "success" | "danger" | "warning" | "default" | "primary" | "secondary";
} => {
  switch (status) {
    case PaymentStatus.PENDENTE:
      return { label: "Pagamento Pendente", color: "danger" };
    case PaymentStatus.PARCIAL:
      return { label: "Pagamento Parcial (50%)", color: "warning" };
    case PaymentStatus.COMPLETO:
      return { label: "Pagamento Completo", color: "success" };
    default:
      return { label: "Status desconhecido", color: "default" };
  }
};

const KanbanCard = ({
  id,
  pedido,
  cliente,
  price,
  date,
  paymentStatus,
}: Props) => {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0 : 1,
  };

  const priceFormatted = Number(price).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL",
  });

  const chipData = getChipData(paymentStatus);

  return (
    <Card
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="bg-white rounded-xl shadow-sm border border-gray-200 p-3 cursor-grab active:cursor-grabbing"
    >
      <div className="text-base font-bold mb-1">{pedido}</div>

      <div className="grid grid-cols-[auto_1fr] gap-x-2 text-sm text-gray-600 items-center">
        <User className="w-4 h-4" />
        <span>{cliente}</span>

        <Calendar className="h-4 w-4" />
        {format(new Date(date), "dd/MM/yyyy")}
      </div>

      <hr className="my-2 border-gray-200" />

      <div className="flex items-center gap-1 text-green-600 text-lg font-semibold">
        {priceFormatted}
      </div>

      <Chip
        className="mt-2 w-fit"
        color={chipData.color}
        size="sm"
        startContent={<Clock className="w-3 h-3" />}
        variant="flat"
      >
        {chipData.label}
      </Chip>
    </Card>
  );
};

export default KanbanCard;
