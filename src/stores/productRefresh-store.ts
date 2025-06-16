import { create } from "zustand";

type ProductsRefreshStore = {
  refresh: number;
  triggerRefresh: () => void;
};

export const useProductsRefreshStore = create<ProductsRefreshStore>((set) => ({
  refresh: 0,
  triggerRefresh: () => set((state) => ({ refresh: state.refresh + 1 })),
}));
