"use client";
import { Input } from "@heroui/input";
import { useForm } from "react-hook-form";
import { toast } from "react-toastify";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/modal";
import { Button } from "@heroui/button";

import { useProductsRefreshStore } from "@/stores/productRefresh-store";
import { createProduct } from "@/actions/product/createProduct";

export default function ProductCreateForm({
  onSuccess,
  isOpen,
  setIsOpen,
}: {
  onSuccess?: () => void;
  isOpen: boolean;
  setIsOpen: (isOpen: boolean) => void;
}) {
  const { register, handleSubmit } = useForm();
  const triggerRefresh = useProductsRefreshStore((s) => s.triggerRefresh);

  const onSubmit = async (data: any) => {
    try {
      await createProduct({
        name: data.name,
        price: parseFloat(data.price),
      });
      triggerRefresh();
      if (onSuccess) onSuccess();
    } catch {
      toast.error("Erro ao criar produto. Por favor, tente novamente.");
    }
  };

  return (
    <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
      <ModalContent className="max-w-3xl">
        <ModalHeader>Nova venda</ModalHeader>
        <ModalBody className="p-4 min-w-3/4 ">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="flex flex-col gap-4">
              <Input
                {...register("name")}
                isRequired
                label="Nome"
                name="name"
              />

              <Input
                {...register("price")}
                isRequired
                label="Preço"
                min="0"
                name="price"
                placeholder="0.00"
                startContent={<span className="text-gray-500">R$</span>}
                step="0.01"
                type="number"
              />
            </div>
          </form>
        </ModalBody>
        <ModalFooter>
          <div className="flex gap-2 justify-between">
            <Button
              type="button"
              variant="light"
              onPress={() => setIsOpen(false)}
            >
              Cancelar
            </Button>
            <Button
              color="primary"
              type="submit"
              onPress={() => handleSubmit(onSubmit)()}
            >
              Criar Produto
            </Button>
          </div>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
