"use server";

import { Product } from "../../types/product";

import { authenticatedApiRequest } from "@/utils/authenticated-api-request";

type Filtros = {
  nome: string;
};
export async function getProducts(): Promise<Product[]> {
  const sellResponse = await authenticatedApiRequest<Product[]>("/produtos", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!sellResponse.success) {
    return [];
  }
  const data: Product[] = sellResponse.data;

  return data;
}
