import { Enrollment } from "../../domain/entities/enrollment.entity";
import type { EnrollmentResponse } from "../interfaces/enrollment-response.interface";
import { ScheduleAdapter } from "./schedule.adapter";

export class EnrollmentAdapter {
  static toDomain(resp: EnrollmentResponse): Enrollment {

    const mappedSchedules = resp.schedules
      ? resp.schedules.map(ScheduleAdapter.toDomain)
      : [];

    const mappedPrerequisites = resp.prerequisites ?? [];

    return new Enrollment(
      resp.id,
      "USER_ID_TEMP",
      resp.subjectId || "SUBJECT_ID_TEMP",
      resp.status as Enrollment["status"],
      resp.academicYear ?? resp.year ?? new Date().getFullYear(),
      resp.subjectLevel ?? 1,
      resp.finalGrade ?? null,
      resp.createdAt ? new Date(resp.createdAt) : new Date(),
      resp.regularMinGrade ?? null,
      resp.promotionMinGrade ?? null,
      resp.passingConditions ?? null,
      resp.subjectName,
      resp.careerName || undefined,
      resp.careerId || undefined,
      resp.statusLabel,
      resp.colorTag,
      mappedSchedules,
      mappedPrerequisites,
    );
  }
}
