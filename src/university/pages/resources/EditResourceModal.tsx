import { useEffect } from "react";
import { useForm } from "react-hook-form";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { Button } from "@/components/ui/button";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import type { ResourceType } from "@/university/domain/entities/resource.entity";
import { useEnrollments } from "@/university/hooks/useEnrollments";
import { useResource, useResourceById } from "@/university/hooks/useResource";
import { CustomModal } from "@/components/custom/CustomModal";


interface EditResourceFormData {
  name: string;
  isRead?: boolean;
  type?: ResourceType;
  enrollmentId?: string;
  url?: string;
  description?: string;
}

export const EditResourceModal = () => {
  const {
    isEditResourceOpen,
    closeEditResource,
    editingResourceId,
    openDeleteResource,
  } = useUniversityStore();

  const { data: resource, isLoading } = useResourceById(
    editingResourceId || undefined
  );
  const { saveResource, resourceMutation } = useResource(
    editingResourceId || undefined
  );
  const { register, handleSubmit, reset } = useForm<EditResourceFormData>();
  const { data: enrollments = [] } = useEnrollments({ withDetails: true });

  useEffect(() => {
    if (resource) {
      reset({
        name: resource.name,
        type: resource.type,
        isRead: resource.isRead,
        enrollmentId: resource.enrollmentId || undefined,
        url: resource.url || undefined,
        description: resource.description || undefined,
      });
    }
  }, [resource, reset]);

  const handleDeleteClick = () => {
    if (!editingResourceId) return;
    closeEditResource();
    openDeleteResource(editingResourceId);
  };

  if (!isEditResourceOpen) return null;

  const onSubmit = async (data: EditResourceFormData) => {
    try {
      await saveResource({
        id: editingResourceId || undefined,
        name: data.name,
        type: data.type,
        isRead: data.isRead,
        enrollmentId: data.enrollmentId,
        url: data.url,
        description: data.description,
      });
      closeEditResource();

    } catch (error) {
      console.error("Error al actualizar el recurso:", error);
    }
  };

  return (
    <CustomModal
      isOpen={isEditResourceOpen}
      onClose={closeEditResource}
      title={isLoading ? undefined : resource?.name || "Editar Recurso"}
      titleClassName="leading-none"
      headerAccentColor="bg-(--accent-primary)"
      onSubmit={isLoading ? undefined : handleSubmit(onSubmit)}
      actions={
        isLoading ? undefined : (
          <div className="flex flex-col sm:flex-row gap-3 w-full">
            <Button
              type="submit"
              disabled={resourceMutation.isPending}
              className="flex-1 bg-(--accent-mint) border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
            >
              {resourceMutation.isPending ? "Guardando..." : "Guardar Cambios"}
            </Button>

            <Button
              type="button"
              onClick={handleDeleteClick}
              className="bg-red-500 hover:bg-red-600 border-4 border-black font-black uppercase text-white shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
            >
              Eliminar
            </Button>

            <Button
              type="button"
              onClick={closeEditResource}
              className="bg-white border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
            >
              Cancelar
            </Button>
          </div>
        )
      }
    >
      {isLoading ? (
        <div className="flex flex-col items-center gap-4 py-10">
          <CustomSpinner />
          <p className="font-black uppercase text-xs">Cargando recurso...</p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="space-y-1">
            <label
              htmlFor="name-edit-resource-input"
              className="block font-black uppercase text-[10px]"
            >
              Nombre del recurso *
            </label>
            <input
              id="name-edit-resource-input"
              title="name"
              {...register("name", { required: true })}
              className="w-full border-4 border-black p-3 font-bold bg-(--accent-secondary) text-black outline-none focus:translate-x-1 focus:translate-y-1 focus:shadow-none transition-all"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="type-edit-resource-select"
              className="block font-black uppercase text-[10px]"
            >
              Tipo de recurso
            </label>
            <select
              id="type-edit-resource-select"
              title="Seleccionar Tipo"
              {...register("type")}
              className="w-full border-4 border-black p-3 font-bold bg-white text-black outline-none focus:translate-x-1 focus:translate-y-1 focus:shadow-none transition-all"
            >
              <option value="PDF">Documento PDF</option>
              <option value="VIDEO">Video Tutorial</option>
              <option value="LINK">Enlace Externo</option>
            </select>
          </div>

          <div className="space-y-1">
            <label
              htmlFor="url-edit-resource-input"
              className="block font-black uppercase text-[10px]"
            >
              URL
            </label>
            <input
              id="url-edit-resource-input"
              type="text"
              {...register("url")}
              className="w-full border-4 border-black p-3 font-bold text-black"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="description-edit-resource-input"
              className="block font-black uppercase text-[10px]"
            >
              Leyenda / Nota
            </label>
            <input
              id="description-edit-resource-input"
              type="text"
              {...register("description")}
              placeholder="Ej: Apunte para el primer parcial"
              className="w-full border-4 border-black p-3 font-bold text-black"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="enrollment-edit-resource-select"
              className="block font-black uppercase text-[10px]"
            >
              Materia
            </label>
            <select
              id="enrollment-edit-resource-select"
              title="Seleccionar Materia"
              {...register("enrollmentId", { required: true })}
              className="w-full border-4 border-black p-3 font-bold bg-white text-black outline-none disabled:opacity-50"
            >
              <option value="">-- Elegir Materia --</option>
              {enrollments.map((e) => (
                <option key={e.id} value={e.id}>
                  {e.subjectName || e.id}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-2 pt-2">
            <input
              id="isRead-edit-resource-input"
              type="checkbox"
              {...register("isRead")}
              className="w-5 h-5 border-4 border-black p-3 font-bold text-black cursor-pointer"
            />
            <label
              htmlFor="isRead-edit-resource-input"
              className="font-black uppercase text-xs cursor-pointer"
            >
              ¿Recurso ya leído?
            </label>
          </div>
        </div>
      )}
    </CustomModal>
  );
};