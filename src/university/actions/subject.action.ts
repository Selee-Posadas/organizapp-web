import { organizApi } from "@/api/organizapi";
import { SubjectAdapter } from "../infrastructure/adapters/subject.adapter";
import type { SubjectResponse } from "../infrastructure/interfaces/subject-response.interface";
import type { Subject } from "../domain/entities/subject.entity";

export const getSubjectsByCareerAction = async (
  careerId: string,
): Promise<Subject[]> => {
  try {
    const { data } = await organizApi.get<SubjectResponse[]>(
      "/university/subject",
      {
        params: { careerId },
      }
    );
    return data.map(SubjectAdapter.toDomain);
  } catch (error) {
    console.error("Action Error (GetSubjects):", error);
    return [];
  }
};

export const createUpdateSubjectAction = async (
  subject: Partial<Subject>,
): Promise<Subject> => {
  const { id, careerId, correlatives, ...data } = subject;

  try {
    let savedSubject: Subject;

    if (id) {
      const payload: Record<string, unknown> = {};
      if (data.name !== undefined) payload.name = data.name;
      if (data.yearLevel !== undefined) payload.yearLevel = Number(data.yearLevel);
      if (data.semester !== undefined) payload.semester = Number(data.semester);
      if (data.credits !== undefined) payload.credits = Number(data.credits);

      const { data: response } = await organizApi.patch<SubjectResponse>(
        `/university/subject/${id}`,
        payload,
      );
      savedSubject = SubjectAdapter.toDomain(response);
    } else {
      if (!careerId || !data.name) {
        throw new Error("Faltan datos obligatorios para crear la materia (careerId, name)");
      }
      const createPayload = {
        careerId,
        name: data.name,
        yearLevel: Number(data.yearLevel ?? 1),
        semester: Number(data.semester ?? 0),
        credits: Number(data.credits ?? 0),
      };

      const { data: response } = await organizApi.post<SubjectResponse>(
        "/university/subject",
        createPayload,
      );
      savedSubject = SubjectAdapter.toDomain(response);
    }

    if (correlatives && correlatives.length > 0) {
      const correlativePromises = correlatives.map((cor) =>
        organizApi.post(
          `/university/subject/${savedSubject.id}/correlative/${cor.requiredSubjectId}`,
          {
            type: cor.type,
          },
        ),
      );

      await Promise.all(correlativePromises);
    }

    return savedSubject;
  } catch (error) {
    console.error("Action Error (SaveSubject):", error);
    throw new Error("No se pudo guardar la materia en el plan de estudios");
  }
};

export const bulkCreateSubjectsAction = async (
  careerId: string,
  subjects: Partial<Subject>[],
) => {
  try {
    const { data } = await organizApi.post(
      `/university/subject/bulk/${careerId}`,
      { subjects },
    );
    return data;
    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    throw new Error("Error en la carga masiva del plan");
  }
};
