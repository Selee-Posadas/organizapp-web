import { useEffect } from "react";
import { useForm } from "react-hook-form";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { Button } from "@/components/ui/button";
import { useEnrollment } from "@/university/hooks/useEnrollment";
import { useEnrollmentById } from "@/university/hooks/useEnrollmentById";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import type { EnrollmentStatus } from "@/university/domain/entities/enrollment.entity";


interface EditEnrollmentFormData {
  academicYear: number;
  status: EnrollmentStatus;
}

export const EditEnrollmentModal = () => {

  const { isEditEnrollmentOpen, closeEditEnrollment, editingEnrollmentId, openDeleteEnrollment } = useUniversityStore();
  const { data: enrollment, isLoading } = useEnrollmentById(editingEnrollmentId || "");
  const { saveEnrollment, enrollmentMutation } = useEnrollment(editingEnrollmentId || "");
  const { register, handleSubmit, reset } = useForm<EditEnrollmentFormData>();


  useEffect(() => {
    if (enrollment) {
      reset({
        academicYear: enrollment.academicYear,
        status: enrollment.status
      });
    }
  }, [enrollment, reset]);

  const handleDeleteClick = () => {
    if (!editingEnrollmentId) return;
    closeEditEnrollment();
    openDeleteEnrollment(editingEnrollmentId);
  };

  if (!isEditEnrollmentOpen) return null;

  const onSubmit = async (data: EditEnrollmentFormData) => {
    try {
      await saveEnrollment({
        ...data,
        id: editingEnrollmentId || undefined
      });
      closeEditEnrollment();
    } catch (error) {
      console.error("Error al actualizar:", error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-(--color-bg) border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] max-w-md w-full text-black">
        {isLoading ? (
          <div className="flex flex-col items-center gap-4 py-10">
            <CustomSpinner />
            <p className="font-black uppercase text-xs">Cargando materia...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <header className="space-y-2">
              <h2 className="text-3xl font-black uppercase italic leading-none">
                {enrollment?.subjectName || "Editar Materia"}
              </h2>
              <div className="h-2 w-20 bg-(--accent-mint) border-2 border-black" />
            </header>

            <div className="space-y-4">
              <div className="space-y-1">
                <label htmlFor="status-select" className="block font-black uppercase text-[10px]">
                  Estado de la materia
                </label>
                <select
                  id="status-select"
                  title="Seleccionar Estado"
                  {...register("status")}
                  className="w-full border-4 border-black p-3 font-bold bg-white text-black outline-none focus:translate-x-1 focus:translate-y-1 focus:shadow-none transition-all"
                >
                  <option value="ENROLLED">Inscripto</option>
                  <option value="STUDYING">Cursando</option>
                  <option value="REGULAR">Regular</option>
                  <option value="APPROVED">Aprobada</option>
                  <option value="PROMOTED">Promocionada</option>
                  <option value="FAILED">Libre / Recursa</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="block font-black uppercase text-[10px]">Año de cursada</label>
                <input
                  type="number"
                  {...register("academicYear", { valueAsNumber: true, min: 1 })}
                  className="w-full border-4 border-black p-3 font-bold text-black"
                />
              </div>
            </div>

            <div className="flex flex-col gap-3 pt-4">
              <div className="flex gap-4">
                <Button
                  type="submit"
                  disabled={enrollmentMutation.isPending}
                  className="flex-1 bg-(--accent-mint) border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all"
                >
                  {enrollmentMutation.isPending ? "Guardando..." : "Guardar"}
                </Button>
                <Button
                  type="button"
                  onClick={closeEditEnrollment}
                  className="bg-white border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all"
                >
                  Cancelar
                </Button>
              </div>
              {/* BOTÓN DE ELIMINAR */}
              <Button
                type="button"
                onClick={handleDeleteClick}
                className="w-full bg-red-100 hover:bg-red-200 border-4 border-black font-black uppercase text-red-700 text-xs py-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all"
              >
                🗑️ Dar de baja esta materia
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};