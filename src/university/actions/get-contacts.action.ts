import { organizApi } from "@/api/organizapi";
import type { Contact, ContactRule } from "../domain/entities/contact.entity";
import type { ContactResponse } from "../infrastructure/interfaces/contact-response.interface";
import { toast } from "sonner";
import { ContactAdapter } from "../infrastructure/adapters/contact.adapter";

export interface ContactsOptions {
  name?: string;
  role?: ContactRule | string;
  institution?: string;
  subjectId?: string;
  careerId?: string;
  carrerId?: string;
}

export const getContactsAction = async (options: ContactsOptions = {}): Promise<Contact[]> => {
  const { name, role, institution, subjectId } = options;
  const careerId = options.careerId || options.carrerId;

  try {
    let url = "/university/contacts/agenda";
    const params: Record<string, string> = {};

    if (subjectId) {
      url = `/university/contacts/subject/${subjectId}`;
    } else if (careerId) {
      url = `/university/contacts/career/${careerId}`;
    } else if (role && role !== "ALL" && role !== "all") {
      url = "/university/contacts/search/role";
      params.role = role;
    } else if (name && name.trim().length >= 3) {
      url = "/university/contacts/search/name";
      params.q = name.trim();
    } else if (institution && institution.trim().length >= 3) {
      url = "/university/contacts/search/institution";
      params.q = institution.trim();
    }

    const { data } = await organizApi.get<ContactResponse[]>(url, {
      params: Object.keys(params).length > 0 ? params : undefined,
    });

    let contacts = data.map(ContactAdapter.toDomain);

    if (name && name.trim().length > 0 && url !== "/university/contacts/search/name") {
      const lowerName = name.trim().toLowerCase();
      contacts = contacts.filter((c) => c.name.toLowerCase().includes(lowerName));
    }
    if (
      role &&
      role !== "ALL" &&
      role !== "all" &&
      url !== "/university/contacts/search/role"
    ) {
      contacts = contacts.filter((c) => c.role === role);
    }

    return contacts;
  } catch (error) {
    console.error("Error al obtener los contactos:", error);
    toast.error("No se pudo obtener los contactos");
    return [];
  }
};
