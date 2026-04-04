import { organizApi } from "@/api/organizapi";
import { AcademicEvaluationAdapter } from "../infrastructure/adapters/academic-evaluation.adapter";
import type { EvaluationResponse } from "../infrastructure/interfaces/evaluation-response.interface";
import { toast } from "sonner";

export const getEvaluationsAction = async () => {
  try {
    const { data } = await organizApi.get<EvaluationResponse[]>('/university/evaluation/details');
    return data.map(AcademicEvaluationAdapter.toDomain);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    toast.error('No se pudo conectar');
    return [];
  }
};