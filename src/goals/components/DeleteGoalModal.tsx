import React from "react";
import { CustomModal } from "@/components/custom/CustomModal";
import { Button } from "@/components/ui/button";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => Promise<void>;
  isPending?: boolean;
}

export const DeleteGoalModal: React.FC<Props> = ({
  isOpen,
  onClose,
  onConfirm,
  isPending = false,
}) => {
  if (!isOpen) return null;

  return (
    <CustomModal
      isOpen={isOpen}
      onClose={onClose}
      title="¿Eliminar Meta?"
      actions={
        <>
          <Button
            type="button"
            disabled={isPending}
            onClick={onConfirm}
            className="flex-1 bg-red-400 hover:bg-red-500 border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
          >
            {isPending ? "Eliminando..." : "Sí, eliminar"}
          </Button>
          <Button
            type="button"
            onClick={onClose}
            className="bg-white border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
          >
            Cancelar
          </Button>
        </>
      }
    >
      <p className="text-sm font-bold text-gray-700">
        ¿Estás segura de que querés eliminar esta meta? Se desvinculará de las tareas asociadas.
      </p>
    </CustomModal>
  );
};