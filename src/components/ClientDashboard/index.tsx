"use client";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import { Sell } from "../../types/sell";
import { VendaResumo } from "../VendaResumo";
import GraficoVendasPorDia from "../GraficoVendasPorDia";
import GraficoVendasPorDiaBarras from "../GraficoVendasPorDiaBar";
import GraficoStatusPedidos from "../GraficoStatus";
import GraficoProdutosPorArrecadacao from "../GraficoProdutosValor";
import GraficoMetodoPagamento from "../GraficoMetodosPagamento";
import GraficoTicketMedioPorDia from "../GraficoTicketMedio";
import GraficoTopClientes from "../GraficoTopClientes";

import { useFiltroStore } from "@/stores/sellsFilters-store";
import { getSells } from "@/actions/sell/getSells";

export default function ClientDashboard() {
  const { filtros } = useFiltroStore();

  const [dados, setDados] = useState<Sell[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const vendas = await getSells(filtros);

        toast.dismiss();
        if (vendas.length === 0) {
          toast.info("Nenhum produto encontrado com os filtros aplicados.");
        }

        setDados(vendas);
        // eslint-disable-next-line @typescript-eslint/no-unused-vars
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
    <div>
      <h2 className="text-xl font-semibold mb-4">Resumo das Vendas</h2>
      <VendaResumo sells={dados} />
      <GraficoVendasPorDia sells={dados} />
      <GraficoVendasPorDiaBarras sells={dados} />
      <GraficoTicketMedioPorDia sells={dados} />
      <GraficoTopClientes sells={dados} />
      <div className="my-8 border-t flex gap-8">
        <GraficoStatusPedidos sells={dados} />

        <GraficoProdutosPorArrecadacao sells={dados} />
        <GraficoMetodoPagamento sells={dados} />
      </div>
    </div>
  );
}
