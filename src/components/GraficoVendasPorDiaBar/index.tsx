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
import { format } from "date-fns";

import { Sell } from "@/types/sell";

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

type Props = {
  sells: Sell[];
};

export default function GraficoVendasPorDiaBarras({ sells }: Props) {
  const vendasPorDia = sells.reduce(
    (acc, venda) => {
      const data = format(new Date(venda.date), "dd/MM");

      if (!acc[data]) {
        acc[data] = {
          total: 0,
          quantidade: 0,
        };
      }

      acc[data].total += venda.price;
      acc[data].quantidade += 1;

      return acc;
    },
    {} as Record<string, { total: number; quantidade: number }>
  );

  const dias = Object.keys(vendasPorDia).sort(
    (a, b) =>
      new Date(a.split("/").reverse().join("-")).getTime() -
      new Date(b.split("/").reverse().join("-")).getTime()
  );

  const data = {
    labels: dias,
    datasets: [
      {
        label: "Valor arrecadado (R$)",
        data: dias.map((dia) => vendasPorDia[dia].total),
        backgroundColor: "rgba(34, 197, 94, 0.7)", // verde médio
        borderRadius: 6,
        borderSkipped: false,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: function (context: any) {
            const dia = context.label;
            const valor = context.parsed.y;
            const quantidade = vendasPorDia[dia]?.quantidade ?? 0;

            return [
              `Valor: R$ ${valor.toFixed(2).replace(".", ",")}`,
              `Pedidos: ${quantidade}`,
              `Dia: ${dia}`,
            ];
          },
        },
      },
    },
    scales: {
      y: {
        title: {
          display: true,
          text: "Valor (R$)",
        },
      },
      x: {
        title: {
          display: true,
          text: "Data",
        },
      },
    },
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 w-full">
      <h2 className="text-lg font-semibold mb-4">Vendas por Dia (Barras)</h2>
      <Bar data={data} options={options} />
    </div>
  );
}
