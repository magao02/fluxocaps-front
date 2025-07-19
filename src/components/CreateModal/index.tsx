"use client";

import { Button } from "@heroui/button";
import { Plus } from "lucide-react";
import { useState } from "react";

interface ModalButtonProps {
  ModalComponent: React.ComponentType<{
    onSuccess: () => void;
    isOpen: boolean;
    setIsOpen: (isOpen: boolean) => void;
  }>;
  label: string;
}

export default function NovaVendaButton({
  ModalComponent,
  label,
}: ModalButtonProps) {
  const [isOpen, setIsOpen] = useState(false);

  const onSucess = () => {
    setIsOpen(false);
  };

  return (
    <>
      <Button color="primary" onPress={() => setIsOpen(true)}>
        <Plus /> {label}
      </Button>
      <ModalComponent
        isOpen={isOpen}
        setIsOpen={setIsOpen}
        onSuccess={onSucess}
      />
    </>
  );
}
