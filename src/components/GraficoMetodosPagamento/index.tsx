"use client";

import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Pie } from "react-chartjs-2";

import { Sell } from "@/types/sell";

ChartJS.register(ArcElement, Tooltip, Legend);

type Props = {
  sells: Sell[];
};

export default function GraficoMetodoPagamento({ sells }: Props) {
  const pagamentoCount = sells.reduce(
    (acc, venda) => {
      const metodo = venda.paymentMethod;

      acc[metodo] = (acc[metodo] || 0) + 1;

      return acc;
    },
    {} as Record<string, number>
  );

  const labels = Object.keys(pagamentoCount);
  const valores = Object.values(pagamentoCount);

  const data = {
    labels,
    datasets: [
      {
        data: valores,
        backgroundColor: labels.map(
          (_, i) => `hsl(${(i * 360) / labels.length}, 70%, 60%)`
        ),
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
          label: (context: any) => {
            const metodo = context.label;
            const count = context.parsed;

            return `${metodo}: ${count} vendas`;
          },
        },
      },
    },
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 w-full max-w-md">
      <h2 className="text-lg font-semibold mb-4">
        Métodos de Pagamento Utilizados
      </h2>
      <Pie data={data} options={options} />
    </div>
  );
}
