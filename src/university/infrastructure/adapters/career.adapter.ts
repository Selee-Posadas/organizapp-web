import { Career, type StudyType } from "../../domain/entities/career.entity";
import { type CareerResponse } from "../interfaces/career-response.interface";

export class CareerAdapter {
  static toDomain(resp: CareerResponse): Career {
    return new Career(
      resp.id,
      resp.name,
      resp.userId,
      resp.institution ?? null,
      (resp.type as StudyType) ?? 'CAREER',
      resp.whatsappGroup ?? null,
      resp.facultyContactInfo ?? null
    );
  }
}