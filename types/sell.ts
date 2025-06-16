export type Sell = {
  id: number;
  name: string;
  price: number;
  date: string;
  status: Status;
};

export enum Status {
  completed = "completed",
  canceled = "canceled",
  pending = "pending",
}
