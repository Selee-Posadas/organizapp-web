export interface ScheduleDetailsResponse {
  id: string;
  enrollmentId: string;
  subjectName: string;
  careerName: string;
  dayOfWeek: number;
  startTime: string;
  endTime: string;
  type: string;
  location?: string | null;
}