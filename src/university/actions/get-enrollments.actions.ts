import { organizApi } from "@/api/organizapi";
import { EnrollmentAdapter } from "../infrastructure/adapters/enrollment.adapter";
import type { EnrollmentResponse } from "../infrastructure/interfaces/enrollment-response.interface";
import type { Enrollment, EnrollmentStatus } from "../domain/entities/enrollment.entity";
import { toast } from "sonner";

interface EnrollmentOptions {
  status?: EnrollmentStatus;
  year?: number;
  subjectId?: string;
  careerId?: string;
  withDetails?: boolean;
}

export const getEnrollmentsAction = async (options: EnrollmentOptions = {}): Promise<Enrollment[]> => {
  const { status, year, subjectId, careerId } = options;

  try {
    const { data } = await organizApi.get<EnrollmentResponse[]>("/university/enroll", {
      params: { status, year, subjectId, careerId },
    });

    return data.map(EnrollmentAdapter.toDomain);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    toast.error("No se pudieron obtener las inscripciones");
    return [];
  }
};
