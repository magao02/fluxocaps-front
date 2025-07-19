import { z } from "zod";

export const sellSchema = z.object({
  client: z.string().min(1, "Cliente é obrigatório"),
  date: z.string().min(1, "Data é obrigatória"),
  status: z.string().min(1, "Status é obrigatório"),
  paymentMethod: z.string().min(1, "Método de pagamento é obrigatório"),
  paymentStatus: z.string().min(1, "Status do pagamento é obrigatório"),
  cliente: z.string().min(1, "Nome do cliente é obrigatório"),
  numero: z.string().min(1, "Número é obrigatório"),
  deliveryAddress: z.string().min(1, "Endereço de entrega é obrigatório"),
  deliveryDate: z.string().min(1, "Data de entrega é obrigatória"),
});
