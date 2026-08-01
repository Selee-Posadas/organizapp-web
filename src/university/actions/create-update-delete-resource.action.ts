import { organizApi } from "@/api/organizapi";
import type { Resource } from "../domain/entities/resource.entity";
import type { ResourceResponse } from "../infrastructure/interfaces/resource-response.interface";
import { ResourceAdapter } from "../infrastructure/adapters/resource.adapter";
import { toast } from "sonner";

export const createUpdateResourceAction = async (
  resourceLike: Partial<Resource>
): Promise<Resource> => {
  const { id, name, type, enrollmentId, url } = resourceLike;
  const isCreating = id === "new" || !id;

  try {
    if (!isCreating && id) {
      const payload: Record<string, unknown> = {};
      if (name !== undefined) payload.name = name;
      if (type !== undefined) payload.type = type;
      if (url !== undefined) payload.url = url;
      if (enrollmentId !== undefined) payload.enrollmentId = enrollmentId;
      if (resourceLike.isRead !== undefined) payload.isRead = resourceLike.isRead;
      if (resourceLike.description !== undefined)
        payload.description = resourceLike.description;

      const { data: response } = await organizApi.patch<ResourceResponse>(
        `/university/resource/${id}`,
        payload
      );
      toast.success("Recurso actualizado correctamente");
      return ResourceAdapter.toDomain(response);
    }

    if (!enrollmentId) {
      throw new Error("Faltan datos obligatorios (Materia) para el recurso");
    }

    if (!name || name.trim().length < 2) {
      throw new Error("El nombre del recurso debe tener al menos 2 caracteres");
    }

    const createPayload = {
      name: name.trim(),
      enrollmentId,
      type: type || "LINK",
      ...(url && url.trim().length > 0 ? { url: url.trim() } : {}),
      ...(resourceLike.description && resourceLike.description.trim().length > 0
        ? { description: resourceLike.description.trim() }
        : {}),
    };


    const { data: response } = await organizApi.post<ResourceResponse>(
      "/university/resource",
      createPayload
    );
    toast.success("Recurso creado correctamente");
    return ResourceAdapter.toDomain(response);
  } catch (error) {
    const rawMessage =
      error instanceof Error ? error.message : "Error desconocido al procesar la solicitud";
    console.error("Error en createUpdateResourceAction:", error);
    toast.error(rawMessage);
    throw new Error(rawMessage);
  }
};

export const toggleReadResourceAction = async (
  id: string,
  isRead: boolean
): Promise<Resource> => {
  try {
    const { data: response } = await organizApi.patch<ResourceResponse>(
      `/university/resource/${id}/toggle-read`,
      { isRead }
    );
    return ResourceAdapter.toDomain(response);
  } catch (error) {
    console.error("Error al cambiar estado de lectura del recurso:", error);
    toast.error("No se pudo actualizar el estado de lectura");
    throw error;
  }
};

export const deleteResourceAction = async (id: string): Promise<boolean> => {
  try {
    await organizApi.delete(`/university/resource/${id}`);
    toast.success("Recurso eliminado correctamente");
    return true;
  } catch (error) {
    console.error("Error al eliminar el recurso:", error);
    toast.error("No se pudo eliminar el recurso");
    return false;
  }
};
