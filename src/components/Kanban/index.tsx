"use client";

import { DndContext, DragOverlay, closestCenter } from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import { useEffect, useState } from "react";

import KanbanColumn from "./column";
import KanbanCard from "./card";

import { OrderStatus, OrderStatusLabels, Sell } from "@/types/sell";
import { getGroupedSells } from "@/actions/sell/getGroupedSell";
import { useFiltroStore } from "@/stores/sellsFilters-store";
import { useSellsRefreshStore } from "@/stores/sellsRefresh-store";

const initialData: Record<OrderStatus, Sell[]> = {
  [OrderStatus.FICHA_ENTREGUE]: [],
  [OrderStatus.EM_FABRICACAO]: [],
  [OrderStatus.ENVIADO]: [],
  [OrderStatus.POS_VENDA]: [],
};

export const OrderStatusColors: Record<
  OrderStatus,
  {
    bg: string;
    border: string;
    text: string;
  }
> = {
  [OrderStatus.FICHA_ENTREGUE]: {
    bg: "bg-blue-100/60", // 60% de opacidade
    border: "border-blue-400",
    text: "text-blue-600",
  },
  [OrderStatus.EM_FABRICACAO]: {
    bg: "bg-yellow-100/60",
    border: "border-yellow-400",
    text: "text-yellow-600",
  },
  [OrderStatus.ENVIADO]: {
    bg: "bg-green-100/60",
    border: "border-green-400",
    text: "text-green-600",
  },
  [OrderStatus.POS_VENDA]: {
    bg: "bg-purple-100/60",
    border: "border-purple-400",
    text: "text-purple-600",
  },
};

const KanbanBoard = () => {
  const [columns, setColumns] = useState(initialData);
  const [activeId, setActiveId] = useState<string | null>(null);
  const { filtros } = useFiltroStore();
  const refresh = useSellsRefreshStore((s) => s.refresh);

  useEffect(() => {
    async function load() {
      const ordered = await getGroupedSells(filtros);

      setColumns(ordered);
    }

    load();
  }, [filtros, refresh]);

  const handleDragStart = (event: any) => {
    setActiveId(event.active.id);
  };

  const handleDragEnd = async (event: any) => {
    const { active, over } = event;

    setActiveId(null);
    if (!over) return;

    const sourceColumn = (Object.values(OrderStatus) as OrderStatus[]).find(
      (status) => columns[status].some((item) => item.id === active.id)
    );
    const targetColumn = (Object.values(OrderStatus) as OrderStatus[]).find(
      (status) => columns[status].some((item) => item.id === over.id)
    );

    if (!sourceColumn || !targetColumn) return;

    if (sourceColumn === targetColumn) {
      const reordered = arrayMove(
        columns[sourceColumn],
        columns[sourceColumn].findIndex((item) => item.id === active.id),
        columns[sourceColumn].findIndex((item) => item.id === over.id)
      );

      setColumns((prev) => ({
        ...prev,
        [sourceColumn]: reordered,
      }));
    } else {
      const movedItem = columns[sourceColumn].find(
        (item) => item.id === active.id
      );

      if (!movedItem) return;

      setColumns((prev) => {
        const newSource = prev[sourceColumn].filter(
          (item) => item.id !== active.id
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
                color={OrderStatusColors[status]}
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
                <KanbanCard
                  cliente={activeItem.cliente}
                  date={activeItem.date}
                  id={activeItem.id}
                  paymentStatus={activeItem.paymentStatus}
                  pedido={activeItem.pedido}
                  price={activeItem.price}
                  title={activeItem.pedido}
                />
              ) : null;
            })()
          : null}
      </DragOverlay>
    </DndContext>
  );
};

export default KanbanBoard;
