import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import { useCareers } from "@/university/hooks/useCareers";
import { useEnrollment } from "@/university/hooks/useEnrollment";
import { useSubjectsByCareer } from "@/university/hooks/useSubjects";
import type { CareerResponse } from "../../infrastructure/interfaces/career-response.interface";
import type { EnrollmentStatus } from "@/university/domain/entities/enrollment.entity";
import { CustomModal } from "@/components/custom/CustomModal";

interface NewEnrollmentFormData {
  subjectId: string;
  academicYear: number;
  status: EnrollmentStatus;
}

export const NewEnrollmentModal = () => {
  const {
    isNewEnrollmentOpen,
    closeNewEnrollment,
    selectedCareerId,
    setSelectedCareerId,
  } = useUniversityStore();

  const { data: careers = [] } = useCareers();
  const { data: subjects = [] } = useSubjectsByCareer(selectedCareerId || "");
  const { saveEnrollment, enrollmentMutation } = useEnrollment("");

  const { register, handleSubmit, reset } = useForm<NewEnrollmentFormData>({
    defaultValues: { subjectId: "", academicYear: 2026, status: "ENROLLED" },
  });

  const onSubmit = async (data: NewEnrollmentFormData) => {
    try {
      await saveEnrollment({
        subjectId: data.subjectId,
        academicYear: data.academicYear,
        status: data.status,
      });
      reset();
      closeNewEnrollment();
    } catch (error) {
      console.error("Error en la inscripción:", error);
    }
  };

  return (
    <CustomModal
      isOpen={isNewEnrollmentOpen}
      onClose={closeNewEnrollment}
      title="Nueva Inscripción"
      onSubmit={handleSubmit(onSubmit)}
      actions={
        <>
          <Button
            type="submit"
            disabled={enrollmentMutation.isPending || !selectedCareerId}
            className="flex-1 bg-(--accent-mint) border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all"
          >
            {enrollmentMutation.isPending ? "Inscribiendo..." : "Inscribirse"}
          </Button>
          <Button
            type="button"
            onClick={closeNewEnrollment}
            className="bg-white border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all"
          >
            Cerrar
          </Button>
        </>
      }
    >
      <div className="space-y-1">
        <label
          htmlFor="career-select"
          className="text-[10px] font-black uppercase text-black"
        >
          1. Carrera / Curso
        </label>
        <select
          id="career-select"
          title="Seleccionar Carrera"
          value={selectedCareerId || ""}
          onChange={(e) => setSelectedCareerId(e.target.value)}
          className="w-full border-4 border-black p-3 font-bold bg-(--accent-secondary) text-black outline-none focus:translate-x-1 focus:translate-y-1 focus:shadow-none transition-all"
        >
          <option value="">-- Seleccionar --</option>
          {careers.map((c: CareerResponse) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1">
        <label
          htmlFor="subject-select"
          className="text-[10px] font-black uppercase text-black"
        >
          2. Materia
        </label>
        <select
          id="subject-select"
          title="Seleccionar Materia"
          {...register("subjectId", { required: true })}
          disabled={!selectedCareerId}
          className="w-full border-4 border-black p-3 font-bold bg-white text-black outline-none disabled:opacity-50"
        >
          <option value="">-- Elegir Materia --</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name} ({s.yearLevel}° Año)
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1">
        <label className="text-[10px] font-black uppercase text-black">
          Año Académico
        </label>
        <input
          type="number"
          {...register("academicYear", { valueAsNumber: true, min: 1 })}
          className="w-full border-4 border-black p-3 font-bold text-black"
        />
      </div>

      <div className="space-y-1">
        <label className="text-[10px] font-black uppercase">
          Estado Inicial
        </label>
        <select
          {...register("status")}
          className="w-full border-4 border-black p-3 font-bold bg-white text-black"
        >
          <option value="ENROLLED">Inscripto (Solo anotado)</option>
          <option value="STUDYING">Cursando (Ya empecé)</option>
        </select>
      </div>
    </CustomModal>
  );
};
