"use client";

import { useEffect, useState } from "react";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import { Select, SelectItem } from "@heroui/select";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/modal";

import DefaultTable from "../DefaultTable";
import { Product } from "../../../types/product";

import { getProducts } from "@/actions/product/getProducts";
import { sellSchema } from "@/schemas/sell.schema";

type SellFormData = z.infer<typeof sellSchema>;

type ProductForm = {
  id: string;
  quantity: number;
  price: number;
  name: string;
};

export default function SellForm({
  onSuccess,
  isOpen,
  setIsOpen,
}: {
  onSuccess?: () => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}) {
  const [step, setStep] = useState(1);
  const {
    register,
    handleSubmit,

    formState: { errors, isValid },

    reset,
  } = useForm<SellFormData>({
    resolver: zodResolver(sellSchema),
    mode: "onChange",
  });

  const [loading, setLoading] = useState(false);

  // Dados da venda

  // Produtos
  const [products, setProducts] = useState<ProductForm[]>([]);
  const [productsList, setProductsList] = useState<Product[]>([]);
  const [productPrice, setProductPrice] = useState(0);
  const [productQuantity, setProductQuantity] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  useEffect(() => {
    async function fetchProducts() {
      try {
        debugger;
        const fetchedProducts = await getProducts({ nome: "" });

        setProductsList(fetchedProducts);
      } catch (error) {
        // eslint-disable-next-line no-console
        console.error("Erro ao carregar produtos:", error);
        toast.error("Erro ao carregar produtos");
      }
    }

    fetchProducts();
  }, []);

  function handleAddProduct() {
    if (!selectedProduct || !selectedProduct.id || productQuantity < 1) {
      toast.warning(
        "Selecione um produto válido e defina uma quantidade maior que zero.",
      );

      return;
    }
    const productExists = products.find((p) => p.id === selectedProduct.id);

    if (productExists) {
      toast.warning(
        "Produto já adicionado. Remova-o primeiro para adicionar novamente.",
      );

      return;
    }
    setProducts((prev) => [
      ...prev,
      {
        id: selectedProduct.id,
        name: selectedProduct.name,
        quantity: productQuantity,
        price: productPrice,
      },
    ]);
    setProductQuantity(1);
    setProductPrice(0);
    setSelectedProduct(null);
  }

  function handleRemoveProduct(productId: string) {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  }

  function handleStepOne() {
    if (!isValid) {
      toast.error("Preencha todos os campos obrigatórios");

      return;
    }
    setStep(2);
  }

  async function onSubmit(data: SellFormData) {
    if (products.length === 0) {
      toast.error("Adicione pelo menos um produto à venda");

      return;
    }

    setLoading(true);
    try {
      const totalPrice = products.reduce(
        (acc, product) => acc + product.price * product.quantity,
        0,
      );
      const datap = {
        ...data,
        price: totalPrice,
        products,
        deliveryStatus: "",
        deliveryTracking: "",
      };

      console.log("Dados da venda:", datap);

      // await createSell({
      //   ...data,
      //   price: totalPrice,
      //   products,
      //   deliveryStatus: "",
      //   deliveryTracking: "",
      // });

      toast.success("Venda criada com sucesso!");
      reset();
      setProducts([]);
      setStep(1);

      if (onSuccess) onSuccess();
    } catch (error) {
      toast.error("Erro ao criar venda");
      // eslint-disable-next-line no-console
      console.error("Erro ao criar venda:", error);
    } finally {
      setLoading(false);
    }
  }

  const handleSelectionChange = (selectedKey: string) => {
    if (selectedKey) {
      const product = productsList.find((p) => p.id === selectedKey);

      if (product) {
        setSelectedProduct(product);
        setProductPrice(product.price);
      }
    }
  };

  const totalAmount = products.reduce(
    (acc, product) => acc + product.price * product.quantity,
    0,
  );

  return (
    <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
      <ModalContent className="max-w-3xl">
        <ModalHeader>Nova venda</ModalHeader>
        <ModalBody className="p-4 min-w-3/4 ">
          <form onSubmit={handleSubmit(step === 1 ? handleStepOne : onSubmit)}>
            {step === 1 && (
              <div className="flex flex-col gap-4">
                <Input
                  {...register("client")}
                  isRequired
                  errorMessage={errors.client?.message}
                  isInvalid={!!errors.client}
                  label="Pedido"
                />
                <Input
                  {...register("date")}
                  isRequired
                  errorMessage={errors.date?.message}
                  isInvalid={!!errors.date}
                  label="Data"
                  type="date"
                />

                <Input
                  {...register("status")}
                  isRequired
                  errorMessage={errors.status?.message}
                  isInvalid={!!errors.status}
                  label="Status"
                />
                <Input
                  {...register("paymentMethod")}
                  isRequired
                  errorMessage={errors.paymentMethod?.message}
                  isInvalid={!!errors.paymentMethod}
                  label="Método de Pagamento"
                />

                <Input
                  {...register("paymentStatus")}
                  isRequired
                  errorMessage={errors.paymentStatus?.message}
                  isInvalid={!!errors.paymentStatus}
                  label="Status do Pagamento"
                />

                <Input
                  {...register("cliente")}
                  isRequired
                  errorMessage={errors.cliente?.message}
                  isInvalid={!!errors.cliente}
                  label="Nome do Cliente"
                />

                <Input
                  {...register("numero")}
                  isRequired
                  errorMessage={errors.numero?.message}
                  isInvalid={!!errors.numero}
                  label="Número do Cliente"
                />

                <Input
                  {...register("deliveryAddress")}
                  isRequired
                  errorMessage={errors.deliveryAddress?.message}
                  isInvalid={!!errors.deliveryAddress}
                  label="Endereço de Entrega"
                />

                <Input
                  {...register("deliveryDate")}
                  isRequired
                  errorMessage={errors.deliveryDate?.message}
                  isInvalid={!!errors.deliveryDate}
                  label="Data da Entrega"
                  type="date"
                />
              </div>
            )}

            {step === 2 && (
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-2 mb-4">
                  <div className="flex">
                    <Select
                      className="max-w-xs"
                      items={productsList}
                      label="Selecionar Produto"
                      placeholder="Escolha um produto"
                      selectedKeys={selectedProduct ? [selectedProduct.id] : []}
                      onSelectionChange={(keys) => {
                        const selectedKey = Array.from(keys)[0] as string;

                        handleSelectionChange(selectedKey);
                      }}
                    >
                      {(animal) => (
                        <SelectItem key={animal.id}>{animal.name}</SelectItem>
                      )}
                    </Select>

                    <Input
                      className="max-w-xs"
                      isDisabled={!selectedProduct}
                      label="Quantidade"
                      min={1}
                      type="number"
                      value={productQuantity.toString()}
                      onChange={(e) =>
                        setProductQuantity(Number(e.target.value))
                      }
                    />

                    <Input
                      className="max-w-xs"
                      isDisabled={!selectedProduct}
                      label="Preço unitário"
                      startContent="R$"
                      step="0.01"
                      type="number"
                      value={productPrice.toString()}
                      onChange={(e) => setProductPrice(Number(e.target.value))}
                    />
                  </div>

                  <Button
                    color="secondary"
                    isDisabled={!selectedProduct}
                    onPress={handleAddProduct}
                  >
                    Adicionar Produto
                  </Button>
                </div>
                <div>
                  <DefaultTable
                    columns={[
                      { name: "Nome", uid: "name" },
                      { name: "Quantidade", uid: "quantity" },
                      { name: "Preço Unit.", uid: "unitPrice" },
                      { name: "Total", uid: "total" },
                      { name: "Ações", uid: "actions" },
                    ]}
                    emptyContent="Nenhum produto adicionado."
                    items={products.map((p) => ({
                      id: p.id,
                      name: p.name,
                      quantity: p.quantity,
                      unitPrice: p.price.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      }),
                      total: (p.price * p.quantity).toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      }),
                      onDelete: () => handleRemoveProduct(p.id),
                    }))}
                  />
                </div>

                {products.length > 0 && (
                  <div className="bg-gray-100 p-4 rounded-lg">
                    <h3 className="text-lg font-semibold">
                      Total da Venda:{" "}
                      {totalAmount.toLocaleString("pt-BR", {
                        style: "currency",
                        currency: "BRL",
                      })}
                    </h3>
                  </div>
                )}
              </div>
            )}
          </form>
        </ModalBody>
        <ModalFooter>
          <Button
            color="danger"
            variant="light"
            onPress={() => setIsOpen(false)}
          >
            Cancelar
          </Button>
          {step === 1 && (
            <Button
              color="primary"
              isDisabled={!isValid}
              type="submit"
              onPress={() => setStep(2)}
            >
              Próxima Etapa: Produtos
            </Button>
          )}

          {step === 2 && (
            <div className="flex gap-2 justify-between">
              <Button type="button" variant="light" onPress={() => setStep(1)}>
                Voltar
              </Button>
              <Button
                color="primary"
                isDisabled={products.length === 0}
                isLoading={loading}
                type="submit"
                onPress={() => handleSubmit(onSubmit)()}
              >
                Salvar Venda
              </Button>
            </div>
          )}
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
