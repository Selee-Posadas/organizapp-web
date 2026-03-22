export interface ContactResponse {
  id: string;
  name: string;
  role: string;
  email?: string;
  phone?: string;
  whatsappLink?: string;
  notes?: string;
  subjectName: string;
  enrollmentId: string; 
}