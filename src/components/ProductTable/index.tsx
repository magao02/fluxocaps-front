"use client";

import { useEffect, useState } from "react";
import { toast } from "react-toastify";

import { Product } from "../../../types/product";

import DefaultTable from "@/components/DefaultTable";
import { useFiltroProductStore } from "@/stores/productsFilters-store";
import { useProductsRefreshStore } from "@/stores/productRefresh-store";
import { getProducts } from "@/actions/product/getProducts";
const columns = [
  { name: "NOME", uid: "name" },
  { name: "PREÇO", uid: "price" },
  { name: "AÇÕES", uid: "actions" },
];

export default function ProductTable() {
  const { filtros } = useFiltroProductStore();
  const refresh = useProductsRefreshStore((s) => s.refresh);

  const [dados, setDados] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetch = async () => {
      setLoading(true);
      try {
        const produtos = await getProducts(filtros);

        toast.dismiss();
        if (produtos.length === 0) {
          toast.info("Nenhum produto encontrado com os filtros aplicados.");
        }

        setDados(produtos);
      } catch {
        setDados([]);
        toast.error("Erro ao buscar vendas. Tente novamente mais tarde.");
      } finally {
        setLoading(false);
      }
    };

    fetch();
  }, [filtros, refresh]);

  if (loading) return <p>Carregando...</p>;

  return (
    <DefaultTable
      columns={columns}
      emptyContent="Sem produtos para mostrar."
      items={dados}
    />
  );
}
