import { useFieldArray, useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import type {
  SubjectType,
  SubjectCorrelativeInfo,
  Subject,
} from "@/university/domain/entities/subject.entity";
import {
  useSubjectMutation,
  useSubjectsByCareer,
} from "@/university/hooks/useSubjects";
import { Plus, Trash2 } from "lucide-react";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  careerId: string;
  subjectToEdit?: Subject | null;
}

interface SubjectFormData {
  name: string;
  yearLevel: number;
  semester: SubjectType;
  credits: number;
  correlatives: SubjectCorrelativeInfo[];
}

export const AddSubjectModal = ({ isOpen, onClose, careerId, subjectToEdit }: Props) => {
  const { mutateAsync: saveSubject, isPending } = useSubjectMutation();
  const { data: availableSubjects = [] } = useSubjectsByCareer(careerId);

  const { register, handleSubmit, reset, control } = useForm<SubjectFormData>({
    values: subjectToEdit ? {
      name: subjectToEdit.name,
      yearLevel: subjectToEdit.yearLevel,
      semester: subjectToEdit.semester,
      credits: subjectToEdit.credits,
      correlatives: subjectToEdit.correlatives || [],
    } : {
      name: "",
      yearLevel: 1,
      semester: 1,
      credits: 0,
      correlatives: [],
    }
  });

  const { fields, append, remove } = useFieldArray({
    control,
    name: "correlatives",
  });

  if (!isOpen) return null;

  const onSubmit = async (data: SubjectFormData) => {
    try {
      await saveSubject({ ...data, id: subjectToEdit?.id, careerId });

      if (!subjectToEdit) {
        reset({ ...data, name: "", correlatives: [] });
      } else {
        onClose();
      }
    } catch (error) {
      console.error("Error al cargar materia", error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <div className="bg-(--color-bg) border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] max-w-md w-full text-black max-h-[90vh] overflow-y-auto">
        <header className="mb-6">
          <h2 className="text-3xl font-black uppercase italic leading-none">
           {subjectToEdit ? 'Editar Materia' : 'Cargar Plan'}
          </h2>
          <div className="h-2 w-16 bg-(--accent-primary) border-2 border-black mt-2" />
        </header>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase">Materia</label>
            <input
              {...register("name", { required: true })}
              autoFocus
              placeholder="Ej: Ciencia de Datos I"
              className="w-full border-4 border-black p-3 font-bold outline-none focus:bg-(--accent-secondary)"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase">Año</label>
              <input
                type="number"
                {...register("yearLevel", { valueAsNumber: true, min: 1 })}
                className="w-full border-4 border-black p-3 font-bold"
              />
            </div>
            <div className="space-y-1">
              <label className="text-[10px] font-black uppercase">
                Créditos / Horas
              </label>
              <input
                type="number"
                {...register("credits", { valueAsNumber: true, min: 0 })}
                className="w-full border-4 border-black p-3 font-bold"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-black uppercase">
              Régimen (Semester)
            </label>
            <select
              {...register("semester", { valueAsNumber: true })}
              className="w-full border-4 border-black p-3 font-bold bg-white outline-none focus:bg-(--accent-secondary)"
            >
              <option value={0}>Anual</option>
              <option value={1}>1° Cuatrimestre</option>
              <option value={2}>2° Cuatrimestre</option>
            </select>
          </div>

          {/* Sección de Correlativas */}
          <div className="border-t-4 border-black pt-4 space-y-4">
            <div className="flex justify-between items-center">
              <label className="text-[10px] font-black uppercase">
                Materias Correlativas
              </label>
              <Button
                type="button"
                onClick={() =>
                  append({ requiredSubjectId: "", type: "APPROVED" })
                }
                className="bg-(--accent-primary) border-2 border-black text-[10px] h-8 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none"
              >
                <Plus size={14} className="mr-1" /> Añadir
              </Button>
            </div>

            {fields.map((field, index) => (
              <div
                key={field.id}
                className="flex gap-2 items-end bg-white border-2 border-black p-2 shadow-[4px_4px_0px_0px_rgba(0,0,0,1)]"
              >
                <div className="flex-1 space-y-1">
                  <select
                    {...register(
                      `correlatives.${index}.requiredSubjectId` as const,
                    )}
                    className="w-full border-2 border-black p-1 text-xs font-bold outline-none"
                  >
                    <option value="">Seleccionar materia...</option>
                    {availableSubjects
                      .filter((s) => s.id !== "new")
                      .map((s) => (
                        <option key={s.id} value={s.id}>
                          {s.name}
                        </option>
                      ))}
                  </select>
                </div>

                <div className="w-32 space-y-1">
                  <select
                    {...register(`correlatives.${index}.type` as const)}
                    className="w-full border-2 border-black p-1 text-xs font-bold outline-none"
                  >
                    <option value="APPROVED">Aprobada</option>
                    <option value="REGULAR">Regular</option>
                  </select>
                </div>

                <Button
                  type="button"
                  onClick={() => remove(index)}
                  className="bg-red-500 border-2 border-black h-8 w-8 p-0"
                >
                  <Trash2 size={14} />
                </Button>
              </div>
            ))}
          </div>

          <div className="flex gap-4 pt-4">
            <Button
              type="submit"
              disabled={isPending}
              className="flex-1 bg-(--accent-mint) border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-1 hover:translate-y-1 transition-all"
            >
              {isPending ? "Guardando..." : "Cargar Materia"}
            </Button>
            <Button
              type="button"
              onClick={onClose}
              className="bg-white border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all"
            >
              Cerrar
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
