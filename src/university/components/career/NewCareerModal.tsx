import React from "react";
import { useForm } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { CustomModal } from "@/components/custom/CustomModal";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import { useCareers, useCareerMutation } from "@/university/hooks/useCareers";
import { StudyTypeLabels, type Career, type StudyType } from "@/university/domain/entities/career.entity";

export interface CareerFormData {
  name: string;
  institution?: string;
  type: string;
  facultyContactInfo?: string;
  whatsappGroup?: string;
}

export const NewCareerModal: React.FC = () => {
  const {
    isNewCareerOpen,
    isEditCareerOpen,
    editingCareerId,
    closeNewCareer,
    closeEditCareer,
  } = useUniversityStore();

  const isOpen = isNewCareerOpen || isEditCareerOpen;
  const isEditing = Boolean(isEditCareerOpen && editingCareerId);

  const { data: careers = [] } = useCareers();
  const { mutateAsync, isPending } = useCareerMutation();

  const careerToEdit = careers.find((c: Career) => c.id === editingCareerId);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<CareerFormData>({
    values: isEditing && careerToEdit
      ? {
        name: careerToEdit.name,
        institution: careerToEdit.institution || "",
        type: careerToEdit.type || "CAREER",
        facultyContactInfo: careerToEdit.facultyContactInfo || "",
        whatsappGroup: careerToEdit.whatsappGroup || "",
      }
      : {
        name: "",
        institution: "",
        type: "CAREER",
        facultyContactInfo: "",
        whatsappGroup: "",
      },
  });

  const handleClose = () => {
    if (isEditing) closeEditCareer();
    else closeNewCareer();
    reset();
  };

  const handleFormSubmit = async (data: CareerFormData) => {

    await mutateAsync({
      ...data,
      id: isEditing ? (editingCareerId || undefined) : undefined,
      name: data.name,
      institution: data.institution,
      type: data.type as StudyType,
      facultyContactInfo: data.facultyContactInfo,
      whatsappGroup: data.whatsappGroup,
    });
  };

  if (!isOpen) return null;

  return (
    <CustomModal
      isOpen={isOpen}
      onClose={handleClose}
      title={isEditing ? "Editar Carrera" : "Nueva Carrera"}
      maxWidth="lg"
      onSubmit={handleSubmit(handleFormSubmit)}
      actions={
        <>
          <Button
            type="submit"
            disabled={isPending}
            className="flex-1 bg-[var(--accent-mint)] border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer"
          >
            {isPending ? "Guardando..." : isEditing ? "Guardar Cambios" : "Crear Carrera"}
          </Button>
          <Button
            type="button"
            onClick={handleClose}
            className="bg-white border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none hover:translate-x-0.5 hover:translate-y-0.5 transition-all cursor-pointer"
          >
            Cancelar
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        <div className="space-y-1">
          <label htmlFor="career-name-input" className="text-[10px] font-black uppercase text-black block">
            Nombre de la Carrera / Estudio *
          </label>
          <input
            id="career-name-input"
            type="text"
            {...register("name", { required: "El nombre es obligatorio" })}
            placeholder="Ej: Tecnicatura en Ciencia de Datos, Ingeniería..."
            className="w-full border-4 border-black p-3 font-bold text-black bg-white outline-none focus:bg-[var(--accent-secondary)] transition-colors"
          />
          {errors.name && (
            <span className="text-[10px] text-red-600 font-bold block">
              {errors.name.message}
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-1">
            <label htmlFor="institution-input" className="text-[10px] font-black uppercase text-black block">
              Institución
            </label>
            <input
              id="institution-input"
              type="text"
              {...register("institution")}
              placeholder="Ej: Universidad"
              className="w-full border-4 border-black p-3 font-bold text-black bg-white outline-none"
            />
          </div>

          <div className="space-y-1">
            <label htmlFor="study-type-select" className="text-[10px] font-black uppercase text-black block">
              Tipo de Estudio
            </label>
            <select
              id="study-type-select"
              {...register("type", { required: true })}
              className="w-full border-4 border-black p-3 font-bold bg-white text-black outline-none focus:bg-[var(--accent-secondary)] transition-colors cursor-pointer"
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
          <label htmlFor="faculty-contact-input" className="text-[10px] font-black uppercase text-black block">
            Información de Contacto
          </label>
          <input
            id="faculty-contact-input"
            type="text"
            {...register("facultyContactInfo")}
            placeholder="Ej: Tel: 0351-123456 / Alumnos: mail@institucion.edu"
            className="w-full border-4 border-black p-3 font-bold text-black bg-white outline-none"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="whatsapp-group-input" className="text-[10px] font-black uppercase text-black block">
            Link Grupo de WhatsApp
          </label>
          <input
            id="whatsapp-group-input"
            type="text"
            {...register("whatsappGroup")}
            placeholder="https://chat.whatsapp.com/..."
            className="w-full border-4 border-black p-3 font-bold text-black bg-white outline-none"
          />
        </div>
      </div>
    </CustomModal>
  );
};