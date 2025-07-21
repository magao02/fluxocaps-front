import { Product } from "./product";

export enum PaymentStatus {
  PENDENTE = "pendente",
  PARCIAL = "50_pago",
  COMPLETO = "100_pago",
}

// Enum para status do pedido
export enum OrderStatus {
  FICHA_ENTREGUE = "ficha_entregue",
  EM_FABRICACAO = "em_fabricacao",
  ENVIADO = "enviado",
  POS_VENDA = "pos_venda",
}

// Enum para empresa de entrega
export enum DeliveryCompany {
  CORREIOS = "correios",
  AZUL_CARGO = "azul_cargo",
  JADLOG = "jadlog",
}

export const PaymentStatusLabels: Record<PaymentStatus, string> = {
  [PaymentStatus.PENDENTE]: "Pendente",
  [PaymentStatus.PARCIAL]: "50% Pago",
  [PaymentStatus.COMPLETO]: "100% Pago",
};

// Labels para status do pedido
export const OrderStatusLabels: Record<OrderStatus, string> = {
  [OrderStatus.FICHA_ENTREGUE]: "Ficha Entregue",
  [OrderStatus.EM_FABRICACAO]: "Em Fabricação",
  [OrderStatus.ENVIADO]: "Enviado",
  [OrderStatus.POS_VENDA]: "Pós-Venda",
};

// Labels para empresa de entrega
export const DeliveryCompanyLabels: Record<DeliveryCompany, string> = {
  [DeliveryCompany.CORREIOS]: "Correios",
  [DeliveryCompany.AZUL_CARGO]: "Azul Cargo",
  [DeliveryCompany.JADLOG]: "Jadlog",
};

export type Sell = {
  id: string;
  pedido: string; // Pedido
  date: Date;
  status: OrderStatus;
  paymentMethod: string;
  paymentStatus: PaymentStatus;
  cliente: string; // Nome do cliente
  numero: string; // Telefone do cliente
  deliveryAddress?: string; // Endereço de entrega (opcional)
  deliveryDate?: Date; // Data da entrega (opcional)
  deliveryCompany: DeliveryCompany;
  trackingCode?: string; // Código de rastreio (opcional)
  price: number; // Preço total
  products: Product[]; // Produtos da venda
};

export type SellFormData = {
  pedido: string;
  date: string;
  status: OrderStatus;
  paymentMethod: string;
  paymentStatus: PaymentStatus;
  cliente: string;
  numero: string;
  deliveryAddress?: string;
  deliveryDate?: string;
  deliveryCompany: DeliveryCompany;
  trackingCode?: string;
  price: number;
  products: Product[];
};

// Tipo para produto no formulário
export type ProductForm = {
  id: string;
  quantity: number;
  price: number;
  name: string;
};
