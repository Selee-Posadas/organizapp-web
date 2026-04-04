
import { organizApi } from "@/api/organizapi";
import type { Career } from "../domain/entities/career.entity";

export const createUpdateCareerAction = async (career: Partial<Career>): Promise<Career> => {
  const { id, userId, ...cleanData } = career;

  try {
    if (id) {
      const { data: response } = await organizApi.patch<Career>(`/university/career/${id}`, cleanData);
      return response;
    }

    const { data: response } = await organizApi.post<Career>('/university/career', cleanData);
    return response;
  } catch (error) {
    console.error("Action Error:", error);
    throw new Error("Error al guardar la carrera en el servidor");
  }
};