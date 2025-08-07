"use client";

import React from "react";
import {
  Table,
  TableHeader,
  TableColumn,
  TableBody,
  TableRow,
  TableCell,
} from "@heroui/table";
import { Chip } from "@heroui/chip";
import { Tooltip } from "@heroui/tooltip";
import { Edit, Eye, Trash2 } from "lucide-react";

interface Column {
  name: string;
  uid: string;
}

export interface DefaultTableProps {
  items: any[];
  columns: Column[];
  emptyContent?: string;
  onView?: (item: any) => void;
  onEdit?: (item: any) => void;
  onDelete?: (item: any) => void;
}

const statusColorMap: Record<string, "default" | "success" | "danger" | "warning" | "primary" | "secondary" | undefined> = {
  completed: "success",
  canceled: "danger",
  pending: "warning",
};
const testeStatus = {
  completed: "finalizado",
  canceled: "cancelado",
  pending: "pendente",
};

export default function DefaultTable({
  items,
  columns,
  emptyContent,
  onView,
  onEdit,
  onDelete,
}: DefaultTableProps) {
  const renderCell = React.useCallback((item: any, columnKey: string) => {
    if (columnKey === "actions") {
      return (
        <div className="relative flex items-end gap-2">
          {onView && (
            <Tooltip content="Detalhes" onClick={() => onView(item)}>
              <span className="text-lg text-default-400 cursor-pointer active:opacity-50">
                <Eye className="text-blue-400" />
              </span>
            </Tooltip>
          )}
          {onEdit && (
            <Tooltip content="Editar" onClick={() => onEdit(item)}>
              <span className="text-lg text-default-400 cursor-pointer active:opacity-50">
                <Edit
                  className="text-yellow-400
"
                />
              </span>
            </Tooltip>
          )}
          {onDelete && (
            <Tooltip color="danger" content="Deletar">
              <span className="text-lg text-danger cursor-pointer active:opacity-50">
                <Trash2 onClick={() => onDelete(item.id)} />
              </span>
            </Tooltip>
          )}
        </div>
      );
    }

    const cellValue = item[columnKey];

    switch (columnKey) {
      case "price":
        const price = Number(cellValue).toLocaleString("pt-BR", {
          style: "currency",
          currency: "BRL",
        });

        return <p className="text-sm">{price}</p>;
      case "status":
        return (
          <Chip
            className="capitalize"
            color={statusColorMap[item.status as keyof typeof statusColorMap]}
            size="sm"
            variant="flat"
          >
            {testeStatus[cellValue as keyof typeof testeStatus]}
          </Chip>
        );
      default:
        return <p className="text-bold text-sm capitalize">{cellValue}</p>;
    }
  }, []);

  return (
    <Table aria-label="Tabela">
      <TableHeader>
        {columns.map((column) => (
          <TableColumn
            key={column.uid}
            align={column.uid === "actions" ? "start" : "start"}
          >
            {column.name}
          </TableColumn>
        ))}
      </TableHeader>
      <TableBody emptyContent={emptyContent} items={[]}>
        {items.map((item) => (
          <TableRow key={item.id}>
            {columns.map((column) => (
              <TableCell key={column.uid}>
                {renderCell(item, column.uid)}
              </TableCell>
            ))}
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}
