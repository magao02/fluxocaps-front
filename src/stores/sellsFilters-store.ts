import { create } from "zustand";

type FiltroState = {
  nome: string;
  datamin: string; // formato ISO: "2024-01-01"
  datamax: string;
};

type FiltroStore = {
  filtros: FiltroState;
  setFiltros: (parciais: Partial<FiltroState>) => void;
  resetFiltros: () => void;
};

const initialState: FiltroState = {
  nome: "",
  datamin: "",
  datamax: "",
};

export const useFiltroStore = create<FiltroStore>((set) => ({
  filtros: initialState,
  setFiltros: (parciais) =>
    set((state) => ({
      filtros: { ...state.filtros, ...parciais },
    })),
  resetFiltros: () => set({ filtros: initialState }),
}));
