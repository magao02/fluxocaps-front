"use client";

import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Pie } from "react-chartjs-2";

import { Sell } from "@/types/sell";
import { OrderStatus, OrderStatusLabels } from "@/types/sell";

ChartJS.register(ArcElement, Tooltip, Legend);

type Props = {
  sells: Sell[];
};

// Cores personalizadas para cada status
const coresPorStatus: Record<OrderStatus, string> = {
  [OrderStatus.FICHA_ENTREGUE]: "rgba(59, 130, 246, 0.6)", // Azul
  [OrderStatus.EM_FABRICACAO]: "rgba(234, 179, 8, 0.6)", // Amarelo
  [OrderStatus.ENVIADO]: "rgba(34, 197, 94, 0.6)", // Verde
  [OrderStatus.POS_VENDA]: "rgba(239, 68, 68, 0.6)", // Vermelho
};

export default function GraficoStatusPedidos({ sells }: Props) {
  const statusCount = sells.reduce(
    (acc, venda) => {
      const status = venda.status;

      acc[status] = (acc[status] || 0) + 1;

      return acc;
    },
    {} as Record<OrderStatus, number>
  );

  const labels = Object.keys(statusCount) as OrderStatus[];

  const data = {
    labels: labels.map((status) => OrderStatusLabels[status]),
    datasets: [
      {
        label: "Status dos Pedidos",
        data: labels.map((status) => statusCount[status]),
        backgroundColor: labels.map((status) => coresPorStatus[status]),
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "bottom" as const,
      },
      tooltip: {
        callbacks: {
          label: function (context: any) {
            const label = context.label || "";
            const value = context.parsed || 0;

            return `${label}: ${value} pedidos`;
          },
        },
      },
    },
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 w-full max-w-md">
      <h2 className="text-lg font-semibold mb-4">Status dos Pedidos</h2>
      <Pie data={data} options={options} />
    </div>
  );
}
