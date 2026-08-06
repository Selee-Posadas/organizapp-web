import { organizApi } from "@/api/organizapi";
import type { Career } from "../domain/entities/career.entity";

export const createUpdateCareerAction = async (career: Partial<Career>): Promise<Career> => {
  const { id, name, institution, type, whatsappGroup, facultyContactInfo } = career;

  const payload: Record<string, unknown> = {};
  if (name !== undefined) payload.name = name;
  if (institution !== undefined) payload.institution = institution;
  if (type !== undefined) payload.type = type;
  if (whatsappGroup !== undefined) payload.whatsappGroup = whatsappGroup;
  if (facultyContactInfo !== undefined) payload.facultyContactInfo = facultyContactInfo;

  try {
    if (id) {
      const { data: response } = await organizApi.patch<Career>(`/university/career/${id}`, payload);
      return response;
    }

    if (!name) {
      throw new Error("El nombre es obligatorio para crear una carrera");
    }

    const { data: response } = await organizApi.post<Career>("/university/career", {
      name,
      ...(institution ? { institution } : {}),
      ...(type ? { type } : {}),
      ...(whatsappGroup ? { whatsappGroup } : {}),
      ...(facultyContactInfo ? { facultyContactInfo } : {}),
    });
    return response;
  } catch (error) {
    console.error("Create/Update Error:", error);
    throw new Error("Error al guardar la carrera en el servidor");
  }
};

export const deleteCareerAction = async (careerId: string): Promise<boolean> => {
  try {
    await organizApi.delete(`/university/career/${careerId}`);
    return true;
  } catch (error) {
    console.error("Delete Error:", error);
    return false;
  }
};
