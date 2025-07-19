"use server";

import { Product } from "../../../types/product";

import { authenticatedApiRequest } from "@/utils/authenticated-api-request";

type Filtros = {
  nome: string;
};
export async function getProducts(formData: Filtros): Promise<Product[]> {
  //const query = new URLSearchParams(formData).toString();

  // const res = await fetch(`http://localhost:3000/api/vendas?${params}`, {
  //   cache: "no-store", // ou "force-cache" se quiser cachear
  // });

  // if (!res.ok) throw new Error("Erro ao buscar vendas");

  const sellResponse = await authenticatedApiRequest<Product[]>("/produtos", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  console.log("sellResponse", sellResponse);

  if (!sellResponse.success) {
    return [];
  }
  const data: Product[] = sellResponse.data;

  return data;
}
