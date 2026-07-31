import { Contact, type ContactRule } from "../../domain/entities/contact.entity";
import type { ContactResponse } from "../interfaces/contact-response.interface";

export class ContactAdapter {
  static toDomain(resp: ContactResponse): Contact {
    return new Contact(
      resp.id,
      resp.enrollmentId ?? '',
      resp.name,
      resp.role as ContactRule,
      resp.email ?? null,
      resp.phone ?? null,
      resp.whatsappLink ?? null,
      resp.notes ?? null,
      resp.subjectName
    );
  }
}