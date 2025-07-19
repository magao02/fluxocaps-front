"use server";

import { authenticatedApiRequest } from "@/utils/authenticated-api-request";

export async function deleteProduct(productId: string) {
  console.log("Deleting product with ID:", productId);
  const res = await authenticatedApiRequest(`/produtos/${productId}`, {
    method: "DELETE",
  });

  if (!res.success) throw new Error("Erro ao criar venda");

  return res.success;
}
