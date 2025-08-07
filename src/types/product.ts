export type Product = {
  id: string;
  name: string;
  price: number;
  quantidade?: number;
  produto?: { name: string };
};
