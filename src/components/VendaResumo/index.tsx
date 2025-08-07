"use client";

import { Card, CardBody, CardHeader } from "@heroui/card";

import { Sell } from "@/types/sell";

type Props = {
  sells: Sell[];
};

export function VendaResumo({ sells }: Props) {
  const totalArrecadado = sells.reduce((acc, s) => acc + Number(s.price), 0);

  console.log("Sells:", sells);

  const totalProdutos = sells.reduce(
    (acc, s) =>
      acc + s.products.reduce((pAcc, p) => pAcc + (p.quantidade ?? 0), 0),
    0
  );

  const totalPedidos = sells.length;

  const clientesUnicos = new Set(sells.map((s) => s.cliente)).size;

  const cards = [
    {
      label: "Total Arrecadado",
      value: totalArrecadado.toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL",
      }),
      bg: "bg-green-100/30",
      titleColor: "text-green-500",
      valueColor: "text-green-700",
    },
    {
      label: "Produtos Vendidos",
      value: totalProdutos,
      bg: "bg-teal-100/30",
      titleColor: "text-teal-500",
      valueColor: "text-teal-700",
    },
    {
      label: "Total de Pedidos",
      value: totalPedidos,
      bg: "bg-amber-100/30",
      titleColor: "text-amber-500",
      valueColor: "text-amber-700",
    },
    {
      label: "Clientes Únicos",
      value: clientesUnicos,
      bg: "bg-rose-100/30",
      titleColor: "text-rose-500",
      valueColor: "text-rose-700",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 mb-6">
      {cards.map((card) => (
        <Card key={card.label} className={`${card.bg} p-3`} shadow="sm">
          <CardHeader className="pb-0">
            <p className={`text-sm font-medium ${card.titleColor}`}>
              {card.label}
            </p>
          </CardHeader>
          <CardBody>
            <p className={`text-2xl font-semibold ${card.valueColor}`}>
              {card.value}
            </p>
          </CardBody>
        </Card>
      ))}
    </div>
  );
}
