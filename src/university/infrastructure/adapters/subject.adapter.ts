import type { EnrollmentStatus } from "@/university/domain/entities/enrollment.entity";
import { Subject, type SubjectType } from "../../domain/entities/subject.entity";
import type { SubjectResponse } from "../interfaces/subject-response.interface";

export class SubjectAdapter {
  static toDomain(resp: SubjectResponse): Subject {
    return new Subject(
      resp.id,
      resp.careerId,
      resp.name,
      resp.yearLevel,
      (resp.semester ?? 0) as SubjectType,
      resp.credits ?? 0,
      (resp.correlatives ?? []).map(c => ({
        requiredSubjectId: c.requiredSubjectId,
        name: c.name,
        type: c.type as EnrollmentStatus
      }))
    );
  }
}