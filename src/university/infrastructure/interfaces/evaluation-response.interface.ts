export interface EvaluationResponse {
  id: string;
  enrollmentId: string;
  subjectName: string;
  careerName: string;
  type: string;
  date: string;
  status: string;
  topics?: string | null;
  grade?: number | null;
  reflection?: string | null;
}