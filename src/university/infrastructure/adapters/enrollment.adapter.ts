
import { Enrollment } from "../../domain/entities/enrollment.entity";
import type { EnrollmentResponse } from "../interfaces/enrollment-response.interface";

export class EnrollmentAdapter {
  static toDomain(resp: EnrollmentResponse): Enrollment {
    return new Enrollment(
      resp.id,
      "USER_ID_TEMP",
      "SUBJECT_ID_TEMP",
      resp.status as Enrollment["status"],
      resp.academicYear,
      resp.finalGrade,
      new Date(),
      resp.subjectName,
      resp.careerName,
      resp.prerequisites
    );
  }
}