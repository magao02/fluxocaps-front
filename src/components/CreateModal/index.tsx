"use client";

import { Button } from "@heroui/button";
import {
  Modal,
  ModalBody,
  ModalContent,
  ModalFooter,
  ModalHeader,
} from "@heroui/modal";
import { Plus } from "lucide-react";
import { useState } from "react";

interface ModalButtonProps {
  Form: React.ComponentType<{ onSuccess: () => void }>;
  label: string;
}

export default function NovaVendaButton({ Form, label }: ModalButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Button color="primary" onPress={() => setIsOpen(true)}>
        <Plus /> {label}
      </Button>
      <Modal isOpen={isOpen} onOpenChange={setIsOpen}>
        <ModalContent className="max-w-3xl">
          <ModalHeader>{label}</ModalHeader>
          <ModalBody className="p-4 min-w-3/4 ">
            <Form onSuccess={() => setIsOpen(false)} />
          </ModalBody>
          <ModalFooter>
            <Button
              color="danger"
              variant="light"
              onPress={() => setIsOpen(false)}
            >
              Cancelar
            </Button>
            <Button
              color="primary"
              onPress={() => {
                // Dispara o submit do form via DOM
                const form = document.querySelector("form");

                if (form) form.requestSubmit();
              }}
            >
              Salvar
            </Button>
          </ModalFooter>
        </ModalContent>
      </Modal>
    </>
  );
}
