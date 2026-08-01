import { organizApi } from "@/api/organizapi";
import { toast } from "sonner";
import type { AcademicEvaluation } from "../domain/entities/academic-evaluation.entity";
import type { EvaluationResponse } from "../infrastructure/interfaces/evaluation-response.interface";

export const createUpdateEvaluationAction = async (
  evaluationLike: Partial<AcademicEvaluation>
): Promise<EvaluationResponse> => {
  const { id, enrollmentId, type, date, status, topics, grade, reflection } = evaluationLike;
  const isCreating = id === "new" || !id;

  try {
    if (!isCreating && id) {
      const payload: Record<string, unknown> = {};
      if (enrollmentId !== undefined) payload.enrollmentId = enrollmentId;
      if (type !== undefined) payload.type = type;
      if (date !== undefined) payload.date = typeof date === "string" ? date : date.toISOString();
      if (status !== undefined) payload.status = status;
      if (topics !== undefined) payload.topics = topics;
      if (grade !== undefined) payload.grade = grade !== null && !isNaN(Number(grade)) ? Number(grade) : undefined;
      if (reflection !== undefined) payload.reflection = reflection;

      const { data: response } = await organizApi.patch<EvaluationResponse>(
        `/university/evaluation/${id}`,
        payload
      );
      toast.success("Evaluación actualizada correctamente");
      return response;
    }

    if (!enrollmentId) {
      throw new Error("Faltan datos obligatorios (Materia) para la evaluación");
    }

    if (!type) {
      throw new Error("El tipo de evaluación es obligatorio");
    }

    const createPayload = {
      enrollmentId,
      type,
      date: date ? (typeof date === "string" ? date : date.toISOString()) : new Date().toISOString(),
      status: status || "PENDING",
      topics: topics || undefined,
      grade: grade !== null && grade !== undefined && !isNaN(Number(grade)) ? Number(grade) : undefined,
      reflection: reflection || undefined,
    };

    const { data: response } = await organizApi.post<EvaluationResponse>(
      "/university/evaluation",
      createPayload
    );
    toast.success("Evaluación creada correctamente");
    return response;
  } catch (error) {
    const rawMessage =
      error instanceof Error ? error.message : "Error desconocido al procesar la solicitud";
    console.error("Error en createUpdateEvaluationAction:", error);
    toast.error(rawMessage);
    throw new Error(rawMessage);
  }
};

export const deleteEvaluationAction = async (id: string): Promise<boolean> => {
  try {
    await organizApi.delete(`/university/evaluation/${id}`);
    toast.success("Evaluación eliminada correctamente");
    return true;
  } catch (error) {
    console.error("Error al eliminar la evaluación:", error);
    toast.error("No se pudo eliminar la evaluación");
    return false;
  }
};
