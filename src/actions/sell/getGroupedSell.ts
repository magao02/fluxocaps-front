"use server";

import { OrderStatus, Sell } from "../../types/sell";

import { getSells } from "./getSells";

type Filtros = {
  nome: string;
  datamin: string;
  datamax: string;
};
export async function getGroupedSells(
  formData: Filtros
): Promise<Record<OrderStatus, Sell[]>> {
  const sells = await getSells(formData);

  const grouped: Record<OrderStatus, Sell[]> = {
    [OrderStatus.FICHA_ENTREGUE]: [],
    [OrderStatus.EM_FABRICACAO]: [],
    [OrderStatus.ENVIADO]: [],
    [OrderStatus.POS_VENDA]: [],
  };

  for (const sell of sells) {
    const status = sell.status as OrderStatus;

    // Só adiciona se o status for válido
    if (grouped[status]) {
      grouped[status].push(sell);
    }
  }

  return grouped;
}
