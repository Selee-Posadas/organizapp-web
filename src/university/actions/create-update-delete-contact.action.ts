import { organizApi } from "@/api/organizapi";
import type { Contact } from "../domain/entities/contact.entity";
import type { ContactResponse } from "../infrastructure/interfaces/contact-response.interface";
import { ContactAdapter } from "../infrastructure/adapters/contact.adapter";
import { toast } from "sonner";


export const createUpdateContactAction = async (
  contactLike: Partial<Contact>
): Promise<Contact> => {
  const { id, name, role, enrollmentId, email, phone, whatsappLink, notes } = contactLike;
  const isCreating = id === 'new' || !id;

  try {
    if (!isCreating && id) {
      const payload: Record<string, unknown> = {};
      if (name !== undefined) payload.name = name;
      if (role !== undefined) payload.role = role;
      if (email !== undefined) payload.email = email;
      if (phone !== undefined) payload.phone = phone;
      if (whatsappLink !== undefined) payload.whatsappLink = whatsappLink;
      if (notes !== undefined) payload.notes = notes;
      if (enrollmentId !== undefined) payload.enrollmentId = enrollmentId;

      const { data: response } = await organizApi.patch<ContactResponse>(
        `/university/contacts/${id}`,
        payload
      );
      toast.success("Contacto actualizado correctamente");
      return ContactAdapter.toDomain(response);
    }

    if (!name || !role || !enrollmentId) {
      throw new Error("Faltan datos obligatorios (Nombre, Rol y Materia) para el contacto");
    }

    const createPayload = {
      name,
      role,
      enrollmentId,
      ...(email !== undefined ? { email } : {}),
      ...(phone !== undefined ? { phone } : {}),
      ...(whatsappLink !== undefined ? { whatsappLink } : {}),
      ...(notes !== undefined ? { notes } : {}),
    };

    const { data: response } = await organizApi.post<ContactResponse>(
      "/university/contacts",
      createPayload
    );
    toast.success("Contacto creado correctamente");
    return ContactAdapter.toDomain(response);
  } catch (error) {
    const rawMessage = error instanceof Error ? error.message : "Error desconocido al procesar la solicitud";

    toast.error(rawMessage);
    throw new Error(rawMessage);
  }
};


export const deleteContactAction = async (id: string): Promise<boolean> => {
  try {
    await organizApi.delete(`/university/contacts/${id}`);
    toast.success("Contacto eliminado correctamente");
    return true;
  } catch (error) {
    console.error("Error al eliminar el contacto:", error);
    toast.error("No se pudo eliminar el contacto");
    return false;
  }
};
