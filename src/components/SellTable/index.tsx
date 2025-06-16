"use client";

import { useEffect, useState } from "react";

import { Sell } from "../../../types/sell";

import DefaultTable from "@/components/DefaultTable";
import { useFiltroStore } from "@/stores/sellsFilters-store";
import { getSells } from "@/actions/sell/getSells";
const columns = [
  { name: "NAME", uid: "name" },
  { name: "PRICE", uid: "price" },
  { name: "STATUS", uid: "status" },
  { name: "ACTIONS", uid: "actions" },
];

export default function SellTable() {
  const { filtros } = useFiltroStore();

  const [dados, setDados] = useState<Sell[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const produtos = await getSells(filtros);

        setDados(produtos);
      } catch (e) {
        console.error("Erro ao buscar produtos", e);
      } finally {
        setLoading(false);
      }
    };

    fetch();
  }, [filtros]);

  if (loading) return <p>Carregando...</p>;

  return (
    <DefaultTable
      columns={columns}
      emptyContent="No sales data available."
      items={dados}
    />
  );
}
