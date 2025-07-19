"use server";

import { Sell } from "../../../types/sell";

import { authenticatedApiRequest } from "@/utils/authenticated-api-request";

type Filtros = {
  nome: string;
  datamin: string;
  datamax: string;
};
export async function getSells(formData: Filtros): Promise<Sell[]> {
  const query = new URLSearchParams(formData).toString();

  const sellResponse = await authenticatedApiRequest<Sell[]>("/vendas", {
    method: "GET",
    headers: {
      "Content-Type": "application/json",
    },
  });

  if (!sellResponse.success) {
    return [];
  }

  const data: Sell[] = sellResponse.data;

  return data;
}
