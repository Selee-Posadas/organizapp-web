import { Button } from "@/components/ui/button";
import { useEnrollments } from "@/university/hooks/useEnrollments";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import { useForm } from "react-hook-form";
import type { ResourceType } from "@/university/domain/entities/resource.entity";
import { useResource } from "@/university/hooks/useResource";
import { CustomModal } from "@/components/custom/CustomModal";

interface NewResourceFormData {
  name: string;
  type: ResourceType;
  enrollmentId: string;
  url?: string;
  description?: string;
}

export const NewResourceModal = () => {
  const { isNewResourceOpen, closeNewResource } = useUniversityStore();
  const { saveResource, resourceMutation } = useResource();
  const { data: enrollments = [] } = useEnrollments({ withDetails: true });

  const { register, handleSubmit, reset } = useForm<NewResourceFormData>({
    defaultValues: { type: "PDF", name: "", enrollmentId: "", url: "", description: "" },
  });

  if (!isNewResourceOpen) return null;

  const onSubmit = async (data: NewResourceFormData) => {
    try {
      await saveResource({
        name: data.name,
        enrollmentId: data.enrollmentId,
        type: data.type,
        url: data.url,
        description: data.description,
      });
      reset();
      closeNewResource();
    } catch (error) {
      console.error("Error al guardar el recurso:", error);
    }
  };

  return (
    <CustomModal
      isOpen={isNewResourceOpen}
      onClose={closeNewResource}
      title="Nuevo Recurso"
      onSubmit={handleSubmit(onSubmit)}
      actions={
        <>
          <Button
            type="submit"
            disabled={resourceMutation.isPending}
            className="flex-1 bg-(--accent-mint) border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
          >
            {resourceMutation.isPending ? "Guardando..." : "Guardar"}
          </Button>
          <Button
            type="button"
            onClick={closeNewResource}
            className="bg-white border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
          >
            Cerrar
          </Button>
        </>
      }
    >
      <div className="space-y-1">
        <label
          htmlFor="name-resource-input"
          className="text-[10px] font-black uppercase text-black block"
        >
          1. Nombre *
        </label>
        <input
          id="name-resource-input"
          title="Nombre del recurso"
          {...register("name", { required: true, minLength: 2 })}
          placeholder="Ej: Guía de ejercicios TP1"
          className="w-full border-4 border-black p-3 font-bold bg-(--accent-secondary) text-black outline-none focus:translate-x-1 focus:translate-y-1 focus:shadow-none transition-all"
        />
      </div>

      <div className="space-y-1">
        <label
          htmlFor="type-resource-select"
          className="text-[10px] font-black uppercase text-black block"
        >
          2. Tipo *
        </label>
        <select
          id="type-resource-select"
          title="Seleccionar tipo de recurso"
          {...register("type", { required: true })}
          className="w-full border-4 border-black p-3 font-bold bg-white text-black outline-none"
        >
          <option value="PDF">Documento PDF</option>
          <option value="VIDEO">Video Tutorial</option>
          <option value="LINK">Enlace Externo</option>
        </select>
      </div>

      <div className="space-y-1">
        <label
          htmlFor="enrollment-resource-select"
          className="text-[10px] font-black uppercase text-black block"
        >
          3. Materia *
        </label>
        <select
          id="enrollment-resource-select"
          title="Seleccionar Materia"
          {...register("enrollmentId", { required: true })}
          className="w-full border-4 border-black p-3 font-bold bg-white text-black outline-none"
        >
          <option value="">-- Elegir Materia --</option>
          {enrollments.map((e) => (
            <option key={e.id} value={e.id}>
              {e.subjectName || e.id}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1">
        <label
          htmlFor="url-resource-input"
          className="text-[10px] font-black uppercase text-black block"
        >
          URL (Opcional)
        </label>
        <input
          id="url-resource-input"
          type="text"
          {...register("url")}
          placeholder="Ej: https://example.com"
          className="w-full border-4 border-black p-3 font-bold text-black"
        />
      </div>

      <div className="space-y-1">
        <label
          htmlFor="description-resource-input"
          className="text-[10px] font-black uppercase text-black block"
        >
          Leyenda / Nota (Opcional)
        </label>
        <input
          id="description-resource-input"
          type="text"
          {...register("description")}
          placeholder="Ej: Apunte para el primer parcial"
          className="w-full border-4 border-black p-3 font-bold text-black"
        />
      </div>
    </CustomModal>
  );
};

