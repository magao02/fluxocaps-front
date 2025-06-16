"use server";
export async function createProduct(product: { name: string; price: number }) {
  const res = await fetch("http://localhost:3000/api/vendas", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(product),
  });

  if (!res.ok) throw new Error("Erro ao criar venda");

  return res.json();
}
