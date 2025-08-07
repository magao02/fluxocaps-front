import { create } from "zustand";

type SellsRefreshStore = {
  refresh: number;
  triggerRefresh: () => void;
};

export const useSellsRefreshStore = create<SellsRefreshStore>((set) => ({
  refresh: 0,
  triggerRefresh: () => set((state) => ({ refresh: state.refresh + 1 })),
}));
