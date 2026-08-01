import { organizApi } from "@/api/organizapi";
import { toast } from "sonner";
import type { EvaluationResponse } from "../infrastructure/interfaces/evaluation-response.interface";
import { AcademicEvaluationAdapter } from "../infrastructure/adapters/academic-evaluation.adapter";

export const getEvaluationByIdAction = async (id: string) => {
    try {
        const { data } = await organizApi.get<EvaluationResponse>(`/university/evaluation/${id}`);

        return AcademicEvaluationAdapter.toDomain(data);
    } catch (error) {
        console.error("Error al obtener la información de la evaluación:", error);
        toast.error("No se pudo obtener la información de la evaluación");
        return null;
    }
};