import { organizApi } from "@/api/organizapi";
import { EnrollmentAdapter } from "../infrastructure/adapters/enrollment.adapter";
import { Enrollment } from "../domain/entities/enrollment.entity";
import type { EnrollmentResponse } from "../infrastructure/interfaces/enrollment-response.interface";
import { toast } from "sonner";
import { mapEnrollmentErrorToSpanish } from "../infrastructure/helpers/enrollment-error.helper";


export const createUpdateEnrollmentAction = async (
  enrollmentLike: Partial<Enrollment>
): Promise<Enrollment> => {
  const { 
    id, subjectId, status, academicYear, finalGrade,
    regularMinGrade, promotionMinGrade, passingConditions 
  } = enrollmentLike;
  const isCreating = id === 'new' || !id;

  try {
    if (!isCreating && id) {
      const payload: Record<string, unknown> = {};
      if (status !== undefined) payload.status = status;
      if (academicYear !== undefined) payload.academicYear = Number(academicYear);
      if (finalGrade !== undefined && finalGrade !== null) {
        payload.finalGrade = Number(finalGrade);
      }
      if (regularMinGrade !== undefined && regularMinGrade !== null) {
        payload.regularMinGrade = Number(regularMinGrade);
      }
      if (promotionMinGrade !== undefined && promotionMinGrade !== null) {
        payload.promotionMinGrade = Number(promotionMinGrade);
      }
      if (passingConditions !== undefined) {
        payload.passingConditions = passingConditions;
      }

      const { data: response } = await organizApi.patch<EnrollmentResponse>(
        `/university/enroll/${id}`,
        payload
      );
      toast.success("Inscripción actualizada correctamente");
      return EnrollmentAdapter.toDomain(response);
    }

    if (!subjectId || !status || academicYear === undefined) {
      throw new Error("Faltan datos obligatorios para la inscripción");
    }

    const createPayload = {
      subjectId,
      status,
      academicYear: Number(academicYear),
      ...(finalGrade !== undefined && finalGrade !== null
        ? { finalGrade: Number(finalGrade) }
        : {}),
    };

    const { data: response } = await organizApi.post<EnrollmentResponse>(
      "/university/enroll",
      createPayload
    );
    toast.success("Inscripción creada correctamente");
    return EnrollmentAdapter.toDomain(response);
  } catch (error) {
    const rawMessage = error instanceof Error ? error.message : "Error desconocido al procesar la solicitud";

    const friendlyMessage = mapEnrollmentErrorToSpanish(rawMessage);
    toast.error(friendlyMessage);
    throw new Error(friendlyMessage);
  }
};


export const deleteEnrollmentAction = async (id: string): Promise<boolean> => {
  try {
    await organizApi.delete(`/university/enroll/${id}`);
    toast.success("Inscripción eliminada correctamente");
    return true;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    toast.error("No se pudo eliminar la inscripción");
    return false;
  }
};