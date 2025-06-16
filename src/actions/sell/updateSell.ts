"use server";
export async function updateSell(
  id: number,
  updates: {
    client?: string;
    price?: number;
    date?: string;
    status?: string;
    products?: { id: string; quantity: number }[];
    paymentMethod?: string;
    paymentStatus?: string;
    deliveryStatus?: string;
    deliveryDate?: string;
    deliveryAddress?: string;
    deliveryTracking?: string;
  },
) {
  const res = await fetch(`http://localhost:3000/api/vendas/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updates),
  });

  if (!res.ok) throw new Error("Erro ao atualizar venda");

  return res.json();
}
