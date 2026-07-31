import { Button } from "@/components/ui/button";
import { useContacts } from "@/university/hooks/useContacts";
import { useEnrollments } from "@/university/hooks/useEnrollments";
import type { ContactRule } from "@/university/domain/entities/contact.entity";
import { useUniversityStore } from "@/university/store/useUniversityStore";
import { useForm } from "react-hook-form";

interface NewContactFormData {
  role: ContactRule;
  name: string;
  enrollmentId: string;
  email?: string;
  phone?: string;
  whatsappLink?: string;
  notes?: string;
}

export const NewContactModal = () => {
  const { isNewContactOpen, closeNewContact } = useUniversityStore();

  const { saveContact, contactsMutation } = useContacts();
  const { data: enrollments = [] } = useEnrollments({ withDetails: true });

  const { register, handleSubmit, reset } = useForm<NewContactFormData>({
    defaultValues: { role: "PEER", name: "", enrollmentId: "" },
  });

  if (!isNewContactOpen) return null;

  const onSubmit = async (data: NewContactFormData) => {
    try {
      await saveContact({
        role: data.role,
        name: data.name,
        enrollmentId: data.enrollmentId,
        email: data.email || undefined,
        phone: data.phone || undefined,
        whatsappLink: data.whatsappLink || undefined,
        notes: data.notes || undefined,
      });
      reset();
      closeNewContact();
    } catch (error) {
      console.error("Error al guardar el contacto:", error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-(--color-bg) border-4 border-black p-8 shadow-[12px_12px_0px_0px_rgba(0,0,0,1)] max-w-md w-full space-y-6">
        <header className="space-y-2">
          <h2 className="text-3xl font-black uppercase italic text-black">
            Nuevo Contacto
          </h2>
          <div className="h-2 w-20 bg-(--accent-mint) border-2 border-black" />
        </header>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div className="space-y-1">
            <label
              htmlFor="name-input"
              className="text-[10px] font-black uppercase text-black block"
            >
              1. Nombre *
            </label>
            <input
              id="name-input"
              title="Nombre"
              {...register("name", { required: true, minLength: 3 })}
              placeholder="Ej: Lic. Gómez o Carlos"
              className="w-full border-4 border-black p-3 font-bold bg-(--accent-secondary) text-black outline-none focus:translate-x-1 focus:translate-y-1 focus:shadow-none transition-all"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="rol-select"
              className="text-[10px] font-black uppercase text-black block"
            >
              2. Rol *
            </label>
            <select
              id="rol-select"
              title="Seleccionar Rol"
              {...register("role", { required: true })}
              className="w-full border-4 border-black p-3 font-bold bg-white text-black outline-none disabled:opacity-50"
            >
              <option value="PEER">Compañero/a</option>
              <option value="PROFESSOR">Profesor/a</option>
              <option value="TUTOR">Tutor/a</option>
            </select>
          </div>

          <div className="space-y-1">
            <label
              htmlFor="enrollment-select"
              className="text-[10px] font-black uppercase text-black block"
            >
              3. Materia (Inscripción) *
            </label>
            <select
              id="enrollment-select"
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

          <div className="space-y-1">
            <label
              htmlFor="phone-input"
              className="text-[10px] font-black uppercase text-black block"
            >
              Teléfono / Celular
            </label>
            <input
              id="phone-input"
              type="text"
              {...register("phone")}
              placeholder="Ej: +54 9 11 1234-5678"
              className="w-full border-4 border-black p-3 font-bold text-black"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="email-input"
              className="text-[10px] font-black uppercase text-black block"
            >
              Email
            </label>
            <input
              id="email-input"
              type="email"
              {...register("email")}
              placeholder="correo@universidad.edu.ar"
              className="w-full border-4 border-black p-3 font-bold text-black"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="whatsapp-input"
              className="text-[10px] font-black uppercase text-black block"
            >
              Link de WhatsApp
            </label>
            <input
              id="whatsapp-input"
              type="text"
              {...register("whatsappLink")}
              placeholder="https://wa.me/..."
              className="w-full border-4 border-black p-3 font-bold text-black"
            />
          </div>

          <div className="space-y-1">
            <label
              htmlFor="notes-input"
              className="text-[10px] font-black uppercase text-black block"
            >
              Notas
            </label>
            <input
              id="notes-input"
              type="text"
              {...register("notes")}
              placeholder="Horario de consulta, aula, etc."
              className="w-full border-4 border-black p-3 font-bold text-black"
            />
          </div>

          <div className="flex gap-4 pt-4">
            <Button
              type="submit"
              disabled={contactsMutation.isPending}
              className="flex-1 bg-(--accent-mint) border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
            >
              {contactsMutation.isPending ? "Guardando..." : "Guardar"}
            </Button>
            <Button
              type="button"
              onClick={closeNewContact}
              className="bg-white border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
            >
              Cerrar
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};
