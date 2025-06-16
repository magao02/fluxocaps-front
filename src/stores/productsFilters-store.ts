import { create } from "zustand";

type FiltroState = {
  nome: string;
};

type FiltroStore = {
  filtros: FiltroState;
  setFiltros: (parciais: Partial<FiltroState>) => void;
  resetFiltros: () => void;
};

const initialState: FiltroState = {
  nome: "",
};

export const useFiltroProductStore = create<FiltroStore>((set) => ({
  filtros: initialState,
  setFiltros: (parciais) =>
    set((state) => ({
      filtros: { ...state.filtros, ...parciais },
    })),
  resetFiltros: () => set({ filtros: initialState }),
}));
