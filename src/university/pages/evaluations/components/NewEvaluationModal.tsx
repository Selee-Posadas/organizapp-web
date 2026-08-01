import { Button } from "@/components/ui/button";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import { useForm } from "react-hook-form";
import { CustomModal } from "@/components/custom/CustomModal";
import type { EvaluationType } from "@/university/domain/entities/academic-evaluation.entity";
import { useEvaluation } from "@/university/hooks/useEvaluation";
import { useEnrollments } from "@/university/hooks/useEnrollments";

interface NewEvaluationFormData {
  type: EvaluationType;
  enrollmentId: string;
  status: string;
  topics: string;
  grade: number;
  reflection: string;
  date: string;
}

export const NewEvaluationModal = () => {
  const { isNewEvaluationOpen, closeNewEvaluation } = useUniversityStore();
  const { saveEvaluation, evaluationMutation } = useEvaluation();
  const { data: enrollments = [] } = useEnrollments({ withDetails: true });

  const { register, handleSubmit, reset } = useForm<NewEvaluationFormData>({
    defaultValues: {
      type: "PARTIAL",
      enrollmentId: "",
      status: "PENDING",
      topics: "",
      grade: 0,
      reflection: "",
      date: new Date().toISOString().split("T")[0],
    },
  });

  if (!isNewEvaluationOpen) return null;

  const onSubmit = async (data: NewEvaluationFormData) => {
    try {
      await saveEvaluation({
        enrollmentId: data.enrollmentId,
        type: data.type,
        status: data.status || "PENDING",
        topics: data.topics || undefined,
        grade: data.grade ? Number(data.grade) : undefined,
        reflection: data.reflection || undefined,
        date: new Date(data.date),
      });
      reset();
      closeNewEvaluation();
    } catch (error) {
      console.error("Error al guardar la evaluación:", error);
    }
  };

  return (
    <CustomModal
      isOpen={isNewEvaluationOpen}
      onClose={closeNewEvaluation}
      title="Nueva Evaluación"
      onSubmit={handleSubmit(onSubmit)}
      actions={
        <>
          <Button
            type="submit"
            disabled={evaluationMutation.isPending}
            className="flex-1 bg-(--accent-mint) border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
          >
            {evaluationMutation.isPending ? "Guardando..." : "Guardar"}
          </Button>
          <Button
            type="button"
            onClick={closeNewEvaluation}
            className="bg-white border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
          >
            Cerrar
          </Button>
        </>
      }
    >
      <div className="space-y-1">
        <label
          htmlFor="type-evaluation-select"
          className="text-[10px] font-black uppercase text-black block"
        >
          1. Tipo de Evaluación *
        </label>
        <select
          id="type-evaluation-select"
          title="Seleccionar tipo de evaluación"
          {...register("type", { required: true })}
          className="w-full border-4 border-black p-3 font-bold bg-white text-black outline-none"
        >
          <option value="PARTIAL">Parcial</option>
          <option value="TP">Trabajo Práctico</option>
          <option value="FINAL">Final</option>
          <option value="PROJECT">Proyecto</option>
          <option value="CHALLENGE">Desafío</option>
        </select>
      </div>

      <div className="space-y-1">
        <label
          htmlFor="enrollment-evaluation-select"
          className="text-[10px] font-black uppercase text-black block"
        >
          2. Materia *
        </label>
        <select
          id="enrollment-evaluation-select"
          title="Seleccionar Materia"
          {...register("enrollmentId", { required: true })}
          className="w-full border-4 border-black p-3 font-bold bg-white text-black outline-none"
        >
          <option value="">-- Elegir Materia --</option>
          {enrollments.map((e) => (
            <option key={e.id} value={e.id}>
              {e.subjectName ? `${e.subjectName} (${e.careerName || ""})` : e.id}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-1">
        <label
          htmlFor="date-evaluation-input"
          className="text-[10px] font-black uppercase text-black block"
        >
          3. Fecha *
        </label>
        <input
          id="date-evaluation-input"
          type="date"
          {...register("date", { required: true })}
          className="w-full border-4 border-black p-3 font-bold text-black bg-white"
        />
      </div>

      <div className="space-y-1">
        <label
          htmlFor="status-evaluation-select"
          className="text-[10px] font-black uppercase text-black block"
        >
          4. Estado
        </label>
        <select
          id="status-evaluation-select"
          title="Seleccionar estado de la evaluación"
          {...register("status")}
          className="w-full border-4 border-black p-3 font-bold bg-white text-black outline-none"
        >
          <option value="PENDING">Pendiente</option>
          <option value="PASSED">Aprobado</option>
          <option value="FAILED">Desaprobado</option>
        </select>
      </div>

      <div className="space-y-1">
        <label
          htmlFor="topics-evaluation-input"
          className="text-[10px] font-black uppercase text-black block"
        >
          5. Temas (Opcional)
        </label>
        <input
          id="topics-evaluation-input"
          type="text"
          {...register("topics")}
          placeholder="Ej: Ecuaciones, Matrices, etc."
          className="w-full border-4 border-black p-3 font-bold text-black"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div className="space-y-1">
          <label
            htmlFor="grade-evaluation-input"
            className="text-[10px] font-black uppercase text-black block"
          >
            Nota (Opcional)
          </label>
          <input
            id="grade-evaluation-input"
            type="number"
            step="0.5"
            min="0"
            max="10"
            {...register("grade")}
            placeholder="0 - 10"
            className="w-full border-4 border-black p-3 font-bold text-black"
          />
        </div>

        <div className="space-y-1">
          <label
            htmlFor="reflection-evaluation-input"
            className="text-[10px] font-black uppercase text-black block"
          >
            Reflexión / Nota
          </label>
          <input
            id="reflection-evaluation-input"
            type="text"
            {...register("reflection")}
            placeholder="Ej: Repasar unidad 4"
            className="w-full border-4 border-black p-3 font-bold text-black"
          />
        </div>
      </div>
    </CustomModal>
  );
};
