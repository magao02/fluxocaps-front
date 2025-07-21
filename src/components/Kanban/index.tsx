"use client";

import { DndContext, DragOverlay, closestCenter } from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import { useState } from "react";

import KanbanColumn from "./column";
import KanbanCard from "./card";

import { OrderStatus, OrderStatusLabels, Sell } from "@/types/sell";

const initialData: Record<OrderStatus, Sell[]> = {
  [OrderStatus.FICHA_ENTREGUE]: [],
  [OrderStatus.EM_FABRICACAO]: [],
  [OrderStatus.ENVIADO]: [],
  [OrderStatus.POS_VENDA]: [],
};

const tasks = {
  "task-1": { id: "task-1", title: "Fazer layout" },
  "task-2": { id: "task-2", title: "Implementar login" },
  "task-3": { id: "task-3", title: "Configurar banco de dados" },
  "task-4": { id: "task-4", title: "Deploy no Vercel" },
};

const KanbanBoard = () => {
  const [columns, setColumns] = useState(initialData);
  const [activeId, setActiveId] = useState<string | null>(null);

  const handleDragStart = (event: any) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = async (event: any) => {
    const { active, over } = event;

    setActiveId(null);
    if (!over) return;

    const sourceColumn = (Object.values(OrderStatus) as OrderStatus[]).find(
      (status) => columns[status].some((item) => item.id === active.id),
    );
    const targetColumn = (Object.values(OrderStatus) as OrderStatus[]).find(
      (status) => columns[status].some((item) => item.id === over.id),
    );

    if (!sourceColumn || !targetColumn) return;

    if (sourceColumn === targetColumn) {
      const reordered = arrayMove(
        columns[sourceColumn],
        columns[sourceColumn].findIndex((item) => item.id === active.id),
        columns[sourceColumn].findIndex((item) => item.id === over.id),
      );

      setColumns((prev) => ({
        ...prev,
        [sourceColumn]: reordered,
      }));
    } else {
      const movedItem = columns[sourceColumn].find(
        (item) => item.id === active.id,
      );

      if (!movedItem) return;

      setColumns((prev) => {
        const newSource = prev[sourceColumn].filter(
          (item) => item.id !== active.id,
        );
        const newTarget = [...prev[targetColumn], movedItem];

        return {
          ...prev,
          [sourceColumn]: newSource,
          [targetColumn]: newTarget,
        };
      });

      // Chamada da API para atualizar o status da venda
      //await updateColumn(active.id, targetColumn);
    }
  };

  return (
    <DndContext
      collisionDetection={closestCenter}
      onDragEnd={handleDragEnd}
      onDragStart={handleDragStart}
    >
      <div className="flex gap-4 overflow-x-auto p-2">
        {Object.entries(columns).map(([columnId]) => {
          const status = columnId as OrderStatus;

          return (
            <SortableContext
              key={status}
              items={columns[status].map((item) => item.id)} // importante para o DnD saber os itens
              strategy={rectSortingStrategy}
            >
              <KanbanColumn
                items={columns[status]} // envia as vendas completas
                title={OrderStatusLabels[status]}
              />
            </SortableContext>
          );
        })}
      </div>

      <DragOverlay>
        {activeId
          ? (() => {
              const activeItem = Object.values(columns)
                .flat()
                .find((item) => item.id === activeId);

              return activeItem ? (
                <KanbanCard id={activeItem.id} title={activeItem.pedido} />
              ) : null;
            })()
          : null}
      </DragOverlay>
    </DndContext>
  );
};

export default KanbanBoard;
