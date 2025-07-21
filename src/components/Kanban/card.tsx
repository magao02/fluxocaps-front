import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import { Card } from "@heroui/card";

type Props = {
  id: string;
  title: string;
};

const KanbanCard = ({ id, title }: Props) => {
  const { attributes, listeners, setNodeRef, transform, transition } =
    useSortable({ id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <Card
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className="p-4 text-sm shadow-md cursor-move hover:shadow-lg transition-all"
    >
      {title}
    </Card>
  );
};

export default KanbanCard;
