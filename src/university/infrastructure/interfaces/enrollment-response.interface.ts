import type { ScheduleDetailsResponse } from "./schedule-details-response.interface";

export interface EnrollmentResponse {
  id: string;
  status: string;
  year?: number;
  subjectLevel?: number;
  academicYear?: number;
  subjectId?: string;
  finalGrade?: number | null;
  subjectName?: string;
  careerName?: string | null;
  careerId?: string | null;
  colorTag?: string;
  statusLabel?: string;
  createdAt?: string;
  regularMinGrade?: number | null;
  promotionMinGrade?: number | null;
  passingConditions?: string | null;
  schedules?: ScheduleDetailsResponse[];
  prerequisites?: { id: string; name: string }[];
}
