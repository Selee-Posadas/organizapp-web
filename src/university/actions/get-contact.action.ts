import { organizApi } from "@/api/organizapi";
import type { Contact } from "../domain/entities/contact.entity";
import type { ContactResponse } from "../infrastructure/interfaces/contact-response.interface";
import { ContactAdapter } from "../infrastructure/adapters/contact.adapter";
import { toast } from "sonner";

export const getContactByIdAction = async (id: string): Promise<Contact | null> => {
  try {
    const { data } = await organizApi.get<ContactResponse>(`/university/contacts/${id}`);
    
    return ContactAdapter.toDomain(data);

  } catch (error) {
    console.error("Error al obtener la información del contacto:", error);
    toast.error("No se pudo obtener la información del contacto");
    return null;
  }
};
