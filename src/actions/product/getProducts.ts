"use server";

import { Product } from "../../../types/product";

type Filtros = {
  nome: string;
};
export async function getProducts(formData: Filtros): Promise<Product[]> {
  //const query = new URLSearchParams(formData).toString();

  // const res = await fetch(`http://localhost:3000/api/vendas?${params}`, {
  //   cache: "no-store", // ou "force-cache" se quiser cachear
  // });

  // if (!res.ok) throw new Error("Erro ao buscar vendas");

  //return res.json();
  return [
    {
      id: 1,
      name: "Product A",
      price: 29.99,
    },
    {
      id: 2,
      name: "Product B",
      price: 49.99,
    },
    {
      id: 3,
      name: "Product C",
      price: 19.99,
    },
    {
      id: 4,
      name: "Product D",
      price: 39.99,
    },
  ];
}
