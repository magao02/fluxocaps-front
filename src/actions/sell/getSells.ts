"use server";

import { Sell, Status } from "../../../types/sell";

type Filtros = {
  nome: string;
  datamin: string;
  datamax: string;
};
export async function getSells(formData: Filtros): Promise<Sell[]> {
  const query = new URLSearchParams(formData).toString();

  console.log("Query Params:", query);
  // const res = await fetch(`http://localhost:3000/api/vendas?${params}`, {
  //   cache: "no-store", // ou "force-cache" se quiser cachear
  // });

  // if (!res.ok) throw new Error("Erro ao buscar vendas");

  const data = {
    sells: [
      {
        id: 1,
        name: "Product A",
        price: 29.99,
        date: "2023-10-01",
        status: "completed",
      },
      {
        id: 2,
        name: "Product B",
        price: 49.99,
        date: "2023-10-02",
        status: "pending",
      },
      {
        id: 3,
        name: "Product C",
        price: 19.99,
        date: "2023-10-03",
        status: "completed",
      },
      {
        id: 4,
        name: "Product D",
        price: 39.99,
        date: "2023-10-04",
        status: "canceled",
      },
    ],
    rows: 4,
  };

  //return res.json();
  return [
    {
      id: 1,
      name: "Product A",
      price: 29.99,
      date: "2023-10-01",
      status: Status.completed,
    },
    {
      id: 2,
      name: "Product B",
      price: 49.99,
      date: "2023-10-02",
      status: Status.pending,
    },
    {
      id: 3,
      name: "Product C",
      price: 19.99,
      date: "2023-10-03",
      status: Status.completed,
    },
    {
      id: 4,
      name: "Product D",
      price: 39.99,
      date: "2023-10-04",
      status: Status.canceled,
    },
  ];
}
