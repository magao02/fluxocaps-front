"use server";

import { SellFormData } from "@/types/sell";
import { authenticatedApiRequest } from "@/utils/authenticated-api-request";

export async function createSell(sell: SellFormData) {
  const res = await authenticatedApiRequest("/vendas", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(sell),
  });

  if (!res.success) throw new Error("Erro ao criar venda");

  return res.data;
}
