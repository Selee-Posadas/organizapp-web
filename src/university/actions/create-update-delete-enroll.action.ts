import { organizApi } from "@/api/organizapi";
import { EnrollmentAdapter } from "../infrastructure/adapters/enrollment.adapter";
import { Enrollment } from "../domain/entities/enrollment.entity";
import type { EnrollmentResponse } from "../infrastructure/interfaces/enrollment-response.interface";
import { toast } from "sonner";


export const createUpdateEnrollmentAction = async (
  enrollmentLike: Partial<Enrollment>
): Promise<Enrollment> => {
  const { id,  subjectId, ...rest } = enrollmentLike;
  const isCreating = id === 'new';

  try {
    const { data } = await organizApi<EnrollmentResponse>({
      url: isCreating ? '/university/enroll' : `/university/enroll/${id}`,
      method: isCreating ? 'POST' : 'PATCH',
      data: isCreating 
        ? { subjectId, academicYear: rest.academicYear }
        : { ...rest }
    });
    toast.success("Inscripción guardada correctamente");

    return EnrollmentAdapter.toDomain(data);



  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    toast.error(`No se pudo ${isCreating ? 'crear' : 'actualizar'} la inscripción`);
    throw new Error('Error en la solicitud de inscripción');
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