import { Product } from "./product";

export type Sell = {
  id: string;
  client: string;
  price: number;
  date: Date;
  products: Product[];
  paymentMethod: string;
  paymentStatus: string;
  deliveryStatus: string;
  deliveryDate: Date;
  deliveryAddress: string;
  deliveryTracking: string;
  status: Status;
};

export enum Status {
  completed = "finalizado",
  canceled = "cancelado",
  pending = "pendente",
}
