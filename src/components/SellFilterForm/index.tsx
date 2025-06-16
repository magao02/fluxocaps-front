"use client";

import { useFiltroStore } from "@/stores/sellsFilters-store";

export default function SellFilterForm() {
  const { filtros, setFiltros, resetFiltros } = useFiltroStore();

  return (
    <div className="flex flex-col md:flex-row gap-4 p-4 bg-gray-100 rounded-lg">
      <div className="flex flex-col">
        <label className="text-sm font-semibold" htmlFor="nome">
          Nome
        </label>
        <input
          className="border border-gray-300 rounded p-2"
          id="nome"
          placeholder="Buscar por nome"
          type="text"
          value={filtros.nome}
          onChange={(e) => setFiltros({ nome: e.target.value })}
        />
      </div>

      <div className="flex flex-col">
        <label className="text-sm font-semibold" htmlFor="datamin">
          Data mínima
        </label>
        <input
          className="border border-gray-300 rounded p-2"
          id="datamin"
          type="date"
          value={filtros.datamin}
          onChange={(e) => setFiltros({ datamin: e.target.value })}
        />
      </div>

      <div className="flex flex-col">
        <label className="text-sm font-semibold" htmlFor="datamax">
          Data máxima
        </label>
        <input
          className="border border-gray-300 rounded p-2"
          id="datamax"
          type="date"
          value={filtros.datamax}
          onChange={(e) => setFiltros({ datamax: e.target.value })}
        />
      </div>

      <button
        className="self-end md:self-auto mt-2 md:mt-6 px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
        onClick={resetFiltros}
      >
        Limpar filtros
      </button>
    </div>
  );
}
