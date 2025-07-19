"use client";

import { Input } from "@heroui/input";
import { Search } from "lucide-react";
import { useState } from "react";

import CreateModal from "../CreateModal";
import ProductCreateForm from "../ProductCreateForm";

import { useFiltroProductStore } from "@/stores/productsFilters-store";
export default function ProductFilterForm() {
  const { filtros, setFiltros } = useFiltroProductStore();
  const [nome, setNome] = useState(filtros.nome);

  return (
    <div className="flex flex-col md:flex-row gap-4 p-4  rounded-lg">
      <div className="flex max-w-wl flex-col">
        <Input
          aria-label="Nome do produto"
          className=" border-gray-300  max-w-xl flex flex-wrap md:flex-nowrap gap-4"
          endContent={
            <Search
              className="text-gray-500 cursor-pointer hover:text-gray-700 transition-colors"
              onClick={() => {
                setFiltros({ nome });
              }}
            />
          }
          id="nome"
          label="Nome do produto"
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
      </div>
      <CreateModal ModalComponent={ProductCreateForm} label="novo produto" />
    </div>
  );
}
