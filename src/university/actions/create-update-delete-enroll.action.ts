import { organizApi } from "@/api/organizapi";
import { EnrollmentAdapter } from "../infrastructure/adapters/enrollment.adapter";
import { Enrollment } from "../domain/entities/enrollment.entity";
import type { EnrollmentResponse } from "../infrastructure/interfaces/enrollment-response.interface";
import { toast } from "sonner";


export const createUpdateEnrollmentAction = async (
  enrollmentLike: Partial<Enrollment>
): Promise<Enrollment> => {
  const { id,  ...data } = enrollmentLike;
  const isCreating = id === 'new';

  try {
    // const { data } = await organizApi<EnrollmentResponse>({
    //   url: isCreating ? '/university/enroll' : `/university/enroll/${id}`,
    //   method: isCreating ? 'POST' : 'PATCH',
    //   data: isCreating 
    //     ? { subjectId, academicYear: rest.academicYear }
    //     : { ...rest }
    // });
    if (id && id !== 'new') {
      const { data: response } = await organizApi.patch<EnrollmentResponse>(`/university/enroll/${id}`, data);
      toast.success("Inscripción guardada correctamente");
      return EnrollmentAdapter.toDomain(response);
    }

    const { data: response } = await organizApi.post<EnrollmentResponse>('/university/enroll', data);
    toast.success("Inscripción guardada correctamente");
    return EnrollmentAdapter.toDomain(response);
    

    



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