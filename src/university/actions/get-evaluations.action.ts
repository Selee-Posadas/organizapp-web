import { organizApi } from "@/api/organizapi";
import { toast } from "sonner";
import { type EvaluationType } from "../domain/entities/academic-evaluation.entity";
import type { EvaluationResponse } from "../infrastructure/interfaces/evaluation-response.interface";
import { AcademicEvaluationAdapter } from "../infrastructure/adapters/academic-evaluation.adapter";
import type { AcademicEvaluation } from "../domain/entities/academic-evaluation.entity";

export interface EvaluationOptions {
  enrollmentId?: string;
  careerId?: string;
  type?: EvaluationType | string;
  date?: string;
  status?: string;
}

export const getEvaluationsAction = async (
  options: EvaluationOptions = {}
): Promise<{ evaluations: AcademicEvaluation[]; meta: any }> => {
  const { enrollmentId, careerId, type, date, status } = options;

  try {
    const params: Record<string, string | number> = {};

    if (enrollmentId && enrollmentId !== "all" && enrollmentId !== "ALL") {
      params.enrollmentId = enrollmentId;
    }
    if (careerId && careerId !== "all" && careerId !== "ALL") {
      params.careerId = careerId;
    }
    if (
      type &&
      type !== "ALL" &&
      type !== "all" &&
      type !== "Todo" &&
      type !== "TODOS"
    ) {
      params.type = type;
    }
    if (
      status &&
      status !== "ALL" &&
      status !== "all" &&
      status !== "Todo" &&
      status !== "TODOS"
    ) {
      params.status = status;
    }
    if (date) {
      params.date = date;
    }

    const { data } = await organizApi.get<any>(
      "/university/evaluation",
      { params }
    );

    const rawList: EvaluationResponse[] = Array.isArray(data) ? data : data?.data || [];
    const meta =
      !Array.isArray(data) && data?.meta
        ? data.meta
        : { totalItems: rawList.length, totalPages: 1, currentPage: 1, limit: 10 };

    const evaluations = rawList.map(AcademicEvaluationAdapter.toDomain);

    return { evaluations, meta };
  } catch (error) {
    console.error("Error al obtener las evaluaciones:", error);
    toast.error("No se pudieron obtener las evaluaciones");
    return {
      evaluations: [],
      meta: { totalItems: 0, totalPages: 1, currentPage: 1, limit: 10 },
    };
  }
};