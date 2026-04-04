import { organizApi } from "@/api/organizapi";
import type { EnrollmentResponse } from "../infrastructure/interfaces/enrollment-response.interface";
import { EnrollmentAdapter } from "../infrastructure/adapters/enrollment.adapter";
import { toast } from "sonner";
import type { Enrollment } from "../domain/entities/enrollment.entity";

export const getEnrollmentByIdAction = async (id: string): Promise<Enrollment | null> => {
  try {
    const { data } = await organizApi.get<EnrollmentResponse>(`/university/enroll/${id}`);
    
    return EnrollmentAdapter.toDomain(data);
  } catch (error) {
    console.error(error);
    toast.error("No se pudo obtener la información de la materia");
    return null;
  }
};