import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { useCareerMutation } from "@/university/hooks/useCareers";
import { StudyTypeLabels, type Career } from "@/university/domain/entities/career.entity";
import { CustomModal } from "@/components/custom/CustomModal";

interface Props {
  isOpen: boolean;
  onClose: () => void;
  careerToEdit?: Career | null;
}

export const NewCareerModal = ({ isOpen, onClose, careerToEdit }: Props) => {
  const { mutateAsync, isPending } = useCareerMutation();

  const { register, handleSubmit, reset } = useForm<Partial<Career>>({
    defaultValues: careerToEdit || {
      name: "",
      institution: "",
      type: "CAREER",
      whatsappGroup: "",
      facultyContactInfo: "",
    },
  });

  if (!isOpen) return null;

  const onSubmit = async (data: Partial<Career>) => {
    try {
      await mutateAsync({ ...data, id: careerToEdit?.id });
      reset();
      onClose();
    } catch (error) {
      console.error('hubo un error', error);
    }
  };

  return (
    <CustomModal
      isOpen={isOpen}
      onClose={onClose}
      title={careerToEdit ? "Editar Carrera" : "Nueva Carrera"}
      maxWidth="lg"
      onSubmit={handleSubmit(onSubmit)}
      actions={
        <>
          <Button
            type="submit"
            disabled={isPending}
            className="flex-1 bg-(--accent-mint) border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all"
          >
            {isPending ? "Guardando..." : "Confirmar"}
          </Button>
          <Button
            type="button"
            onClick={onClose}
            className="bg-white border-4 border-black font-black uppercase text-black"
          >
            Cancelar
          </Button>
        </>
      }
    >
      <div className="space-y-1">
        <label className="text-[10px] font-black uppercase">
          Nombre de la Carrera
        </label>
        <input
          {...register("name", { required: true })}
          className="w-full border-4 border-black p-3 font-bold outline-none focus:bg-(--accent-secondary)"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="space-y-1">
          <label className="text-[10px] font-black uppercase">
            Institución (IES, UTN, etc.)
          </label>
          <input
            {...register("institution")}
            className="w-full border-4 border-black p-3 font-bold outline-none"
          />
        </div>

        <div className="space-y-1">
          <label
            htmlFor="study-type"
            className="text-[10px] font-black uppercase text-black"
          >
            Tipo de estudio
          </label>
          <select
            id="study-type"
            title="Seleccionar tipo de estudio"
            {...register("type", { required: true })}
            className="w-full border-4 border-black p-3 font-bold bg-white outline-none text-black focus:bg-(--accent-secondary) transition-colors"
          >
            {Object.entries(StudyTypeLabels).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-1">
        <label className="text-[10px] font-black uppercase">
          Información de contacto (Facultad)
        </label>
        <input
          {...register("facultyContactInfo")}
          className="w-full border-4 border-black p-3 font-bold outline-none"
        />
      </div>

      <div className="space-y-1">
        <label className="text-[10px] font-black uppercase">
          Link Grupo WhatsApp
        </label>
        <input
          {...register("whatsappGroup")}
          className="w-full border-4 border-black p-3 font-bold outline-none text-blue-600 underline"
        />
      </div>
    </CustomModal>
  );
};
