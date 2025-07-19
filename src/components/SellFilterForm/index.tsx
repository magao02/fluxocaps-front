"use client";

import { Input } from "@heroui/input";
import { DateRangePicker } from "@heroui/date-picker";
import {
  CalendarDate,
  CalendarDateTime,
  ZonedDateTime,
} from "@internationalized/date";
import { RangeValue } from "@heroui/calendar";
import { Search } from "lucide-react";
import { useState } from "react";

import CreateModal from "../CreateModal";
import SellCreateForm from "../SellCreateForm";

import { useFiltroStore } from "@/stores/sellsFilters-store";
const teste = [
  {
    id: "10",
    name: "Carregando...",
    price: 0,
  },
  {
    id: "22",
    name: "Carregando...",
    price: 20,
  },
];

export default function SellFilterForm() {
  const { filtros, setFiltros } = useFiltroStore();
  const [nome, setNome] = useState(filtros.nome);

  const setPeriod = (
    value:
      | RangeValue<CalendarDate | CalendarDateTime | ZonedDateTime>
      | undefined
      | null,
  ) => {
    setFiltros({
      datamin: value?.start?.toString() || "",
      datamax: value?.end?.toString() || "",
    });
  };

  return (
    <div className="flex flex-col md:flex-row gap-4 p-4  rounded-lg">
      <div className="flex max-w-wl flex-col">
        <Input
          aria-label="Nome do cliente"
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
          label="Nome do cliente"
          type="text"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
        />
      </div>
      <DateRangePicker
        aria-label="Período da venda"
        className="max-w-xs"
        description="Selecione o período da venda"
        label="Período da venda"
        onChange={(value) => setPeriod(value)}
      />
      <CreateModal ModalComponent={SellCreateForm} label="Nova venda" />
    </div>
  );
}
