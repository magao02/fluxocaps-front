"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { Bar } from "react-chartjs-2";

import { Sell } from "@/types/sell";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

type Props = {
  sells: Sell[];
};

export default function GraficoTopClientes({ sells }: Props) {
  // Agrupar por cliente
  const clientesMap = sells.reduce(
    (acc, venda) => {
      const nome = venda.cliente || "Não informado";

      if (!acc[nome]) {
        acc[nome] = { total: 0, quantidade: 0 };
      }
      acc[nome].total += venda.price;
      acc[nome].quantidade += 1;

      return acc;
    },
    {} as Record<string, { total: number; quantidade: number }>
  );

  // Pegar os 5 maiores por valor total
  const topClientes = Object.entries(clientesMap)
    .sort((a, b) => b[1].total - a[1].total)
    .slice(0, 5);

  const labels = topClientes.map(([nome]) => nome);
  const valores = topClientes.map(([_, data]) => data.total);

  const data = {
    labels,
    datasets: [
      {
        label: "Total Gasto (R$)",
        data: valores,
        backgroundColor: "rgba(54, 162, 235, 0.6)",
        borderColor: "rgba(54, 162, 235, 1)",
        borderWidth: 1,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      tooltip: {
        callbacks: {
          label: (context: any) => `R$ ${context.parsed.y.toFixed(2)} gastos`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: (tickValue: string | number) =>
            `R$ ${typeof tickValue === "number" ? tickValue.toFixed(0) : tickValue}`,
        },
      },
    },
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 w-full">
      <h2 className="text-lg font-semibold mb-4">
        Top 5 Clientes por Valor Gasto
      </h2>
      <Bar data={data} options={options} />
    </div>
  );
}
