import { organizApi } from "@/api/organizapi";
import { EnrollmentAdapter } from "../infrastructure/adapters/enrollment.adapter";
import type { EnrollmentResponse } from "../infrastructure/interfaces/enrollment-response.interface";
import type { Enrollment, EnrollmentStatus } from "../domain/entities/enrollment.entity";
import { toast } from "sonner";

interface EnrollmentOptions {
  status?: EnrollmentStatus;
  year?: number;
  subjectId?: string;
  withDetails?: boolean;
}

const URL_MAP ={
  withDetails: '/details',
  status: '/search/status',
  year: '/search/year',
  subjectId: (id: string) => `/subject/${id}`
}

export const getEnrollmentsAction = async (options: EnrollmentOptions = {}): Promise<Enrollment[]> => {
  const { status, year, subjectId, withDetails = false } = options;


  let subPath = '';
  if (withDetails) subPath = URL_MAP.withDetails;
  else if (subjectId) subPath = URL_MAP.subjectId(subjectId);
  else if (status) subPath = URL_MAP.status;
  else if (year) subPath = URL_MAP.year;

  try {

    const { data } = await organizApi.get<EnrollmentResponse[]>(`/university/enroll${subPath}`, {
      params: { status, year }
    });

    return data.map(EnrollmentAdapter.toDomain);
    
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    toast.error("No se pudieron obtener las inscripciones");
    return [];
  }
};

