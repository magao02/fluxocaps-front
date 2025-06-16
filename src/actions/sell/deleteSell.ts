"use server";
export async function deleteSell(id: number) {
  const res = await fetch(`http://localhost:3000/api/vendas/${id}`, {
    method: "DELETE",
  });

  if (!res.ok) throw new Error("Erro ao deletar venda");

  return res.json();
}
