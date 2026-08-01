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
import { CustomModal } from "@/components/custom/CustomModal";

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
    <CustomModal
      isOpen={isOpen}
      onClose={onClose}
      title={subjectToEdit ? "Editar Materia" : "Cargar Plan"}
      titleClassName="leading-none"
      headerAccentColor="bg-(--accent-primary)"
      onSubmit={handleSubmit(onSubmit)}
      actions={
        <>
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
        </>
      }
    >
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
          Cuatrimestre / Régimen
        </label>
        <select
          {...register("semester", { valueAsNumber: true })}
          className="w-full border-4 border-black p-3 font-bold bg-white"
        >
          <option value={1}>1° Cuatrimestre</option>
          <option value={2}>2° Cuatrimestre</option>
          <option value={0}>Anual</option>
        </select>
      </div>

      {/* SECCIÓN CORRELATIVAS */}
      <div className="space-y-2 border-t-2 border-black/10 pt-4">
        <div className="flex justify-between items-center">
          <label className="text-[10px] font-black uppercase">
            Correlativas Requeridas
          </label>
          <Button
            type="button"
            onClick={() =>
              append({
                requiredSubjectId: "",
                type: "APPROVED",
              })
            }
            className="bg-(--accent-secondary) border-2 border-black text-xs font-black uppercase px-2 py-1 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all flex items-center gap-1"
          >
            <Plus size={14} /> Agregar
          </Button>
        </div>

        {fields.map((field, index) => (
          <div key={field.id} className="flex gap-2 items-center">
            <select
              {...register(`correlatives.${index}.requiredSubjectId` as const, {
                required: true,
              })}
              className="flex-1 border-4 border-black p-2 font-bold text-xs bg-white"
            >
              <option value="">-- Seleccionar Materia --</option>
              {availableSubjects
                .filter((s) => s.id !== subjectToEdit?.id)
                .map((s) => (
                  <option key={s.id} value={s.id}>
                    {s.name} ({s.yearLevel}° Año)
                  </option>
                ))}
            </select>

            <select
              {...register(`correlatives.${index}.type` as const)}
              className="w-32 border-4 border-black p-2 font-bold text-xs bg-white"
            >
              <option value="REGULAR">Regularizada</option>
              <option value="APPROVED">Aprobada</option>
            </select>

            <Button
              type="button"
              onClick={() => remove(index)}
              className="bg-red-500 text-white border-2 border-black p-2 shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none"
            >
              <Trash2 size={16} />
            </Button>
          </div>
        ))}
      </div>
    </CustomModal>
  );
};
