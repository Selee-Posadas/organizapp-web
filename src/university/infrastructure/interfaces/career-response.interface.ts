export interface CareerResponse {
  id: string;
  name: string;
  userId: string;
  institution?: string | null;
  type: string;
  whatsappGroup?: string | null;
  facultyContactInfo?: string | null;
  createdAt: string;
  updatedAt: string;
}