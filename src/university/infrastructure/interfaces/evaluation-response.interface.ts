export interface EvaluationResponse {
  id: string;
  enrollmentId: string;
  type: string;
  date: string;
  status: string;
  topics?: string | null;
  grade?: number | null;
  reflection?: string | null;
  subjectName?: string;
  careerName?: string;
  careerId?: string;
  colorTag?: string;
  isUrgent?: boolean;
  statusLabel?: string;
}