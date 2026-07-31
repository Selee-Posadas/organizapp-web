import { useEffect } from "react";
import { useForm } from "react-hook-form";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { Button } from "@/components/ui/button";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import { useContact, useContactById } from "@/university/hooks/useContact";
import type { ContactRule } from "@/university/domain/entities/contact.entity";

interface EditContactFormData {
  name?: string;
  role?: ContactRule;
  phone?: string;
  email?: string;
  whatsappLink?: string;
  notes?: string;
}

export const EditContactModal = () => {
  const { isEditContactOpen, closeEditContact, editingContactId, openDeleteContact } = useUniversityStore();
  const { data: contact, isLoading } = useContactById(editingContactId || "");
  const { saveContact, contactMutation } = useContact(editingContactId || "");
  const { register, handleSubmit, reset } = useForm<EditContactFormData>();

  useEffect(() => {
    if (contact) {
      reset({
        name: contact.name,
        role: contact.role,
        phone: contact.phone || "",
        email: contact.email || "",
        whatsappLink: contact.whatsappLink || "",
        notes: contact.notes || "",
      });
    }
  }, [contact, reset]);

  const handleDeleteClick = () => {
    if (!editingContactId) return;
    closeEditContact();
    openDeleteContact(editingContactId);
  };

  if (!isEditContactOpen) return null;

  const onSubmit = async (data: EditContactFormData) => {
    try {
      await saveContact({
        ...data,
        id: editingContactId || undefined,
      });
      closeEditContact();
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
            <p className="font-black uppercase text-xs">Cargando contacto...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <header className="space-y-2">
              <h2 className="text-3xl font-black uppercase italic leading-none">
                {contact?.name || "Editar Contacto"}
              </h2>
              <div className="h-2 w-20 bg-(--accent-primary) border-2 border-black" />
            </header>

            <div className="space-y-4">
              <div className="space-y-1">
                <label htmlFor="name-edit-input" className="block font-black uppercase text-[10px]">
                  Nombre
                </label>
                <input
                  id="name-edit-input"
                  title="name"
                  {...register("name", { required: true })}
                  className="w-full border-4 border-black p-3 font-bold bg-(--accent-secondary) text-black outline-none focus:translate-x-1 focus:translate-y-1 focus:shadow-none transition-all"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="role-edit-select" className="block font-black uppercase text-[10px]">
                  Rol
                </label>
                <select
                  id="role-edit-select"
                  title="Seleccionar Rol"
                  {...register("role")}
                  className="w-full border-4 border-black p-3 font-bold bg-white text-black outline-none focus:translate-x-1 focus:translate-y-1 focus:shadow-none transition-all"
                >
                  <option value="PEER">Compañero/a</option>
                  <option value="PROFESSOR">Profesor/a</option>
                  <option value="TUTOR">Tutor/a</option>
                </select>
              </div>

              <div className="space-y-1">
                <label htmlFor="phone-edit-input" className="block font-black uppercase text-[10px]">
                  Teléfono / Celular
                </label>
                <input
                  id="phone-edit-input"
                  type="text"
                  {...register("phone")}
                  className="w-full border-4 border-black p-3 font-bold text-black"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="email-edit-input" className="block font-black uppercase text-[10px]">
                  Email
                </label>
                <input
                  id="email-edit-input"
                  type="email"
                  {...register("email")}
                  className="w-full border-4 border-black p-3 font-bold text-black"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="whatsapp-edit-input" className="block font-black uppercase text-[10px]">
                  Link de WhatsApp
                </label>
                <input
                  id="whatsapp-edit-input"
                  type="text"
                  {...register("whatsappLink")}
                  className="w-full border-4 border-black p-3 font-bold text-black"
                />
              </div>

              <div className="space-y-1">
                <label htmlFor="notes-edit-input" className="block font-black uppercase text-[10px]">
                  Notas
                </label>
                <input
                  id="notes-edit-input"
                  type="text"
                  {...register("notes")}
                  className="w-full border-4 border-black p-3 font-bold text-black"
                />
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 pt-4">
              <Button
                type="submit"
                disabled={contactMutation.isPending}
                className="flex-1 bg-(--accent-mint) border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
              >
                {contactMutation.isPending ? "Guardando..." : "Guardar Cambios"}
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
                onClick={closeEditContact}
                className="bg-white border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
              >
                Cancelar
              </Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};