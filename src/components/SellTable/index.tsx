"use client";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import { Sell } from "../../../types/sell";

import DefaultTable from "@/components/DefaultTable";
import { useFiltroStore } from "@/stores/sellsFilters-store";
import { getSells } from "@/actions/sell/getSells";
const columns = [
  { name: "NAME", uid: "client" },
  { name: "PREÇO", uid: "price" },
  { name: "STATUS", uid: "status" },
  { name: "AÇÕES", uid: "actions" },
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

        toast.dismiss();
        if (produtos.length === 0) {
          toast.info("Nenhum produto encontrado com os filtros aplicados.");
        }

        setDados(produtos);
      } catch (e) {
        setDados([]);
        toast.error("Erro ao buscar vendas. Tente novamente mais tarde.");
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
