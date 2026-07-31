export interface ContactResponse {
  id: string;
  name: string;
  role: string;
  email?: string | null;
  phone?: string | null;
  whatsappLink?: string | null;
  notes?: string | null;
  subjectName?: string;
  enrollmentId?: string;
}