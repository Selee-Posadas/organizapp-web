export interface EnrollmentResponse {
  id: string;
  status: string;
  year?: number;
  academicYear?: number;
  subjectId?: string;
  finalGrade?: number | null;
  subjectName?: string;
  careerName?: string | null;
  careerId?: string | null;
  colorTag?: string;
  statusLabel?: string;
  prerequisites?: { id: string; name: string }[];
  createdAt?: string;
}
