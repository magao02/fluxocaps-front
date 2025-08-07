"use client";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Legend,
  BarElement,
} from "chart.js";
import { Bar } from "react-chartjs-2";

import { Sell } from "@/types/sell";

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Tooltip,
  Legend
);

type Props = {
  sells: Sell[];
};

export default function GraficoTicketMedioPorDia({ sells }: Props) {
  // Agrupar por data
  const ticketsPorDia = sells.reduce(
    (acc, venda) => {
      const dia = new Date(venda.date).toLocaleDateString("pt-BR");

      if (!acc[dia]) {
        acc[dia] = { total: 0, quantidade: 0 };
      }
      acc[dia].total += venda.price;
      acc[dia].quantidade += 1;

      return acc;
    },
    {} as Record<string, { total: number; quantidade: number }>
  );

  const dias = Object.keys(ticketsPorDia).sort(
    (a, b) =>
      new Date(a.split("/").reverse().join("-")).getTime() -
      new Date(b.split("/").reverse().join("-")).getTime()
  );

  const tickets = dias.map(
    (dia) => ticketsPorDia[dia].total / ticketsPorDia[dia].quantidade
  );

  const data = {
    labels: dias,
    datasets: [
      {
        label: "Ticket Médio (R$)",
        data: tickets,
        borderColor: "rgba(75,192,192,1)",
        backgroundColor: "rgba(75,192,192,0.2)",
        tension: 0.3,
        fill: true,
        pointRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: "top" as const,
      },
      tooltip: {
        callbacks: {
          label: (context: any) =>
            `Ticket Médio: R$ ${context.parsed.y.toFixed(2)}`,
        },
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: {
          callback: function (tickValue: string | number) {
            const num =
              typeof tickValue === "number" ? tickValue : Number(tickValue);

            return `R$ ${num.toFixed(2)}`;
          },
        },
      },
    },
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 w-full">
      <h2 className="text-lg font-semibold mb-4">Ticket Médio por Dia</h2>
      <Bar data={data} options={options} />
    </div>
  );
}
