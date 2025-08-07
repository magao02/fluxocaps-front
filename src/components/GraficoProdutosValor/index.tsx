"use client";

import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";
import { Pie } from "react-chartjs-2";

import { Sell } from "@/types/sell";

ChartJS.register(ArcElement, Tooltip, Legend);

type Props = {
  sells: Sell[];
};

export default function GraficoProdutosPorArrecadacao({ sells }: Props) {
  const arrecadacaoPorProduto = sells.reduce(
    (acc, venda) => {
      venda.products.forEach((produto) => {
        console.log(produto);
        const nome = produto.produto?.name ?? "Produto desconhecido";
        const valor = produto.price * (produto.quantidade ?? 1);

        acc[nome] = (acc[nome] || 0) + valor;
      });

      return acc;
    },
    {} as Record<string, number>
  );

  const labels = Object.keys(arrecadacaoPorProduto);
  const valores = Object.values(arrecadacaoPorProduto);

  const data = {
    labels,
    datasets: [
      {
        data: valores,
        backgroundColor: labels.map(
          (_, i) => `hsl(${(i * 360) / labels.length}, 70%, 60%)` // Gera cores distintas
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
            const nome = context.label;
            const valor = context.parsed;

            return `${nome}: R$ ${valor.toFixed(2)}`;
          },
        },
      },
    },
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-4 w-full max-w-md">
      <h2 className="text-lg font-semibold mb-4">
        Produtos com Maior Arrecadação
      </h2>
      <Pie data={data} options={options} />
    </div>
  );
}
