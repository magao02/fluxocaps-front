import { z } from "zod";

import { PaymentStatus, OrderStatus, DeliveryCompany } from "@/types/sell";

export const sellSchema = z.object({
  pedido: z.string().min(1, "Pedido é obrigatório"),
  date: z.string().min(1, "Data é obrigatória"),
  status: z.nativeEnum(OrderStatus, {
    errorMap: () => ({ message: "Status é obrigatório" }),
  }),
  paymentMethod: z.string().min(1, "Método de pagamento é obrigatório"),
  paymentStatus: z.nativeEnum(PaymentStatus, {
    errorMap: () => ({ message: "Status do pagamento é obrigatório" }),
  }),
  cliente: z.string().min(1, "Nome do cliente é obrigatório"),
  numero: z
    .string()
    .min(10, "Telefone deve ter pelo menos 10 dígitos")
    .regex(/^\(\d{2}\)\s\d{4,5}-\d{4}$/, "Formato de telefone inválido"),
  deliveryAddress: z.string().optional(),
  deliveryDate: z.string().optional(),
  deliveryCompany: z.nativeEnum(DeliveryCompany, {
    errorMap: () => ({ message: "Empresa de entrega é obrigatória" }),
  }),
  trackingCode: z.string().optional(),
});
