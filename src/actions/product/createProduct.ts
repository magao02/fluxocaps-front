"use server";

import { authenticatedApiRequest } from "@/utils/authenticated-api-request";

export async function createProduct(product: { name: string; price: number }) {
  const res = await authenticatedApiRequest("/produtos", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });

  if (!res.success) throw new Error("Erro ao criar venda");

  return res.data;
}
