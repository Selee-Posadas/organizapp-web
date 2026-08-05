import React from "react";
import { Button } from "@/components/ui/button";
import { CustomModal } from "@/components/custom/CustomModal";
import { useTaskStore } from "@/tasks/store/useTaskStore";
import { useTask } from "@/tasks/hooks/useTasks";
import { toast } from "sonner";
import { AlertTriangle } from "lucide-react";
import CustomSpinner from "@/components/custom/CustomSpinner";

export const DeleteTaskModal: React.FC = () => {
  const { isDeleteTaskOpen, deleteTaskId, closeDeleteTask } = useTaskStore();
  const { task, isLoadingTask, deleteTask, isDeleting } = useTask(deleteTaskId);

  if (!isDeleteTaskOpen || !deleteTaskId) return null;

  const handleDelete = async () => {
    try {
      await deleteTask(deleteTaskId);
      toast.success("Tarea eliminada correctamente");
      closeDeleteTask();
    } catch (error) {
      console.error("Error al eliminar tarea:", error);
    }
  };

  return (
    <CustomModal
      isOpen={isDeleteTaskOpen}
      onClose={closeDeleteTask}
      title="Eliminar Tarea"
      onSubmit={(e) => {
        e.preventDefault();
        handleDelete();
      }}
      actions={
        <>
          <Button
            type="submit"
            disabled={isDeleting || isLoadingTask}
            className="flex-1 bg-red-400 border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
          >
            {isDeleting ? "Eliminando..." : "Sí, Eliminar"}
          </Button>
          <Button
            type="button"
            onClick={closeDeleteTask}
            className="bg-white border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
          >
            Cancelar
          </Button>
        </>
      }
    >
      {isLoadingTask ? (
        <div className="py-8 flex justify-center">
          <CustomSpinner />
        </div>
      ) : (
        <div className="flex flex-col items-center text-center p-4 space-y-3">
          <div className="w-12 h-12 bg-red-200 border-4 border-black flex items-center justify-center shadow-[3px_3px_0px_0px_rgba(0,0,0,1)]">
            <AlertTriangle className="w-6 h-6 text-red-900" />
          </div>
          <p className="text-sm font-bold text-black">
            ¿Estás seguro de que deseas eliminar la tarea{" "}
            <span className="font-black underline">
              "{task?.title || "seleccionada"}"
            </span>
            ?
          </p>
          <p className="text-xs font-bold text-gray-600">
            Esta acción no se puede deshacer y desvinculará cualquier progreso de
            meta asociado.
          </p>
        </div>
      )}
    </CustomModal>
  );
};
