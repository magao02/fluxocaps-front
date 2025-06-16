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
}

const statusColorMap = {
  completed: "success",
  canceled: "danger",
  pending: "warning",
};

export default function DefaultTable({
  items,
  columns,
  emptyContent,
}: DefaultTableProps) {
  const renderCell = React.useCallback((item: any, columnKey: any) => {
    if (columnKey === "actions") {
      return (
        <div className="relative flex items-end gap-2">
          <Tooltip content="Details">
            <span className="text-lg text-default-400 cursor-pointer active:opacity-50">
              <Eye />
            </span>
          </Tooltip>
          <Tooltip content="Edit user">
            <span className="text-lg text-default-400 cursor-pointer active:opacity-50">
              <Edit />
            </span>
          </Tooltip>
          <Tooltip color="danger" content="Delete user">
            <span className="text-lg text-danger cursor-pointer active:opacity-50">
              <Trash2 />
            </span>
          </Tooltip>
        </div>
      );
    }

    const cellValue = item[columnKey];

    switch (columnKey) {
      case "price":
        return (
          <p className="text-sm">
            {cellValue.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </p>
        );
      case "status":
        return (
          <Chip
            className="capitalize"
            color={statusColorMap[item.status]}
            size="sm"
            variant="flat"
          >
            {cellValue}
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
