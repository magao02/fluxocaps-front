"use server";
export async function createSell(sell: {
  client: string;
  price: number;
  date: string;
  status: string;
  products: { id: string; quantity: number }[];
  paymentMethod: string;
  paymentStatus: string;
  deliveryStatus: string;
  deliveryDate: string;
  deliveryAddress: string;
  deliveryTracking: string;
}) {
  const res = await fetch("http://localhost:3000/api/vendas", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(sell),
  });

  if (!res.ok) throw new Error("Erro ao criar venda");

  return res.json();
}
