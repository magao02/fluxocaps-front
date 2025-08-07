"use client";

import { useEffect, useState } from "react";
import { Input } from "@heroui/input";
import { Button } from "@heroui/button";
import { toast } from "react-toastify";
import { Controller, useForm } from "react-hook-form";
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
import { Product } from "../../types/product";

import { getProducts } from "@/actions/product/getProducts";
import { sellSchema } from "@/schemas/sell.schema";
import {
  PaymentStatus,
  OrderStatus,
  DeliveryCompany,
  PaymentStatusLabels,
  OrderStatusLabels,
  DeliveryCompanyLabels,
  ProductForm,
} from "@/types/sell";
import { createSell } from "@/actions/sell/createSell";
import { useSellsRefreshStore } from "@/stores/sellsRefresh-store";

type SellFormData = z.infer<typeof sellSchema>;

export default function SellForm({
  onSuccess,
  isOpen,
  setIsOpen,
}: {
  onSuccess?: () => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}) {
  const formatPhoneNumber = (value: string) => {
    // Remove todos os caracteres não numéricos
    const cleanValue = value.replace(/\D/g, "");

    // Aplica a formatação baseada no tamanho
    if (cleanValue.length <= 10) {
      // Formato: (xx) xxxx-xxxx
      return cleanValue
        .replace(/(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{4})(\d)/, "$1-$2");
    } else {
      // Formato: (xx) xxxxx-xxxx
      return cleanValue
        .replace(/(\d{2})(\d)/, "($1) $2")
        .replace(/(\d{5})(\d)/, "$1-$2");
    }
  };
  const [step, setStep] = useState(1);
  const {
    register,
    handleSubmit,
    control,
    formState: { errors, isValid },
    reset,
  } = useForm<SellFormData>({
    resolver: zodResolver(sellSchema),
    mode: "onChange",
  });

  const triggerRefresh = useSellsRefreshStore((s) => s.triggerRefresh);

  const [loading, setLoading] = useState(false);

  // Dados da venda

  // Produtos
  const [products, setProducts] = useState<ProductForm[]>([]);
  const [productsList, setProductsList] = useState<Product[]>([]);
  const [productPrice, setProductPrice] = useState(0);
  const [productQuantity, setProductQuantity] = useState(1);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const paymentStatusOptions = Object.values(PaymentStatus).map((status) => ({
    id: status,
    name: PaymentStatusLabels[status],
  }));

  const orderStatusOptions = Object.values(OrderStatus).map((status) => ({
    id: status,
    name: OrderStatusLabels[status],
  }));

  const deliveryCompanyOptions = Object.values(DeliveryCompany).map(
    (company) => ({
      id: company,
      name: DeliveryCompanyLabels[company],
    })
  );

  useEffect(() => {
    async function fetchProducts() {
      try {
        debugger;
        const fetchedProducts = await getProducts();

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
        "Selecione um produto válido e defina uma quantidade maior que zero."
      );

      return;
    }
    const productExists = products.find((p) => p.id === selectedProduct.id);

    if (productExists) {
      toast.warning(
        "Produto já adicionado. Remova-o primeiro para adicionar novamente."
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
        0
      );

      await createSell({
        ...data,
        price: totalPrice,
        products,
      });

      triggerRefresh();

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
    0
  );

  return (
    <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
      <ModalContent className="max-w-3xl">
        <ModalHeader>Nova venda</ModalHeader>
        <ModalBody className="p-4 min-w-3/4 ">
          <form onSubmit={handleSubmit(step === 1 ? handleStepOne : onSubmit)}>
            {step === 1 && (
              <div className="flex flex-col gap-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    {...register("pedido")}
                    isRequired
                    errorMessage={errors.pedido?.message}
                    isInvalid={!!errors.pedido}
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
                </div>

                <Controller
                  control={control}
                  name="status"
                  render={({ field: { onChange, value } }) => (
                    <Select
                      isRequired
                      errorMessage={errors.status?.message}
                      isInvalid={!!errors.status}
                      items={orderStatusOptions}
                      label="Status"
                      placeholder="Selecione o status do pedido"
                      selectedKeys={value ? [value] : []}
                      onSelectionChange={(keys) => {
                        const selectedKey = Array.from(keys)[0] as OrderStatus;

                        onChange(selectedKey);
                      }}
                    >
                      {(option) => (
                        <SelectItem key={option.id}>{option.name}</SelectItem>
                      )}
                    </Select>
                  )}
                />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    {...register("paymentMethod")}
                    isRequired
                    errorMessage={errors.paymentMethod?.message}
                    isInvalid={!!errors.paymentMethod}
                    label="Método de Pagamento"
                  />

                  <Controller
                    control={control}
                    name="paymentStatus"
                    render={({ field: { onChange, value } }) => (
                      <Select
                        isRequired
                        errorMessage={errors.paymentStatus?.message}
                        isInvalid={!!errors.paymentStatus}
                        items={paymentStatusOptions}
                        label="Status do Pagamento"
                        placeholder="Selecione o status do pagamento"
                        selectedKeys={value ? [value] : []}
                        onSelectionChange={(keys) => {
                          const selectedKey = Array.from(
                            keys
                          )[0] as PaymentStatus;

                          onChange(selectedKey);
                        }}
                      >
                        {(option) => (
                          <SelectItem key={option.id}>{option.name}</SelectItem>
                        )}
                      </Select>
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    {...register("cliente")}
                    isRequired
                    errorMessage={errors.cliente?.message}
                    isInvalid={!!errors.cliente}
                    label="Nome do Cliente"
                  />

                  <Controller
                    control={control}
                    name="numero"
                    render={({ field: { onChange, value } }) => (
                      <Input
                        isRequired
                        errorMessage={errors.numero?.message}
                        isInvalid={!!errors.numero}
                        label="Telefone do Cliente"
                        maxLength={15}
                        placeholder="(11) 99999-9999"
                        startContent={
                          <div className="pointer-events-none flex items-center">
                            <span className="text-default-400 text-small">
                              📞
                            </span>
                          </div>
                        }
                        value={value || ""}
                        onChange={(e) => {
                          const formattedValue = formatPhoneNumber(
                            e.target.value
                          );

                          onChange(formattedValue);
                        }}
                      />
                    )}
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Controller
                    control={control}
                    name="deliveryCompany"
                    render={({ field: { onChange, value } }) => (
                      <Select
                        isRequired
                        errorMessage={errors.deliveryCompany?.message}
                        isInvalid={!!errors.deliveryCompany}
                        items={deliveryCompanyOptions}
                        label="Empresa de Entrega"
                        placeholder="Selecione a empresa de entrega"
                        selectedKeys={value ? [value] : []}
                        onSelectionChange={(keys) => {
                          const selectedKey = Array.from(
                            keys
                          )[0] as DeliveryCompany;

                          onChange(selectedKey);
                        }}
                      >
                        {(option) => (
                          <SelectItem key={option.id}>{option.name}</SelectItem>
                        )}
                      </Select>
                    )}
                  />

                  <Input
                    {...register("trackingCode")}
                    errorMessage={errors.trackingCode?.message}
                    isInvalid={!!errors.trackingCode}
                    label="Código de Rastreio"
                    placeholder="Digite o código de rastreio (opcional)"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Input
                    {...register("deliveryAddress")}
                    errorMessage={errors.deliveryAddress?.message}
                    isInvalid={!!errors.deliveryAddress}
                    label="Endereço de Entrega"
                  />

                  <Input
                    {...register("deliveryDate")}
                    errorMessage={errors.deliveryDate?.message}
                    isInvalid={!!errors.deliveryDate}
                    label="Data da Entrega"
                    type="date"
                  />
                </div>
                <div />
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
