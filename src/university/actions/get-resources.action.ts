import { organizApi } from "@/api/organizapi";
import type { ResourceType } from "../domain/entities/resource.entity";
import type { PaginatedResourceResponse } from "../infrastructure/interfaces/resource-response.interface";
import { ResourceAdapter } from "../infrastructure/adapters/resource.adapter";
import { toast } from "sonner";
import type { PaginatedResourcesResult } from "../domain/entities/resource.entity";

export interface ResourceOptions {
  name?: string;
  type?: ResourceType | string;
  enrollmentId?: string;
  careerId?: string;
  page?: number;
  limit?: number;
}

export const getResourcesAction = async (
  options: ResourceOptions = {}
): Promise<PaginatedResourcesResult> => {
  const { name, type, enrollmentId, careerId, page = 1, limit = 10 } = options;

  try {
    const params: Record<string, string | number> = {
      page,
      limit,
    };

    if (enrollmentId && enrollmentId !== "all" && enrollmentId !== "ALL") {
      params.enrollmentId = enrollmentId;
    }
    if (careerId && careerId !== "all" && careerId !== "ALL") {
      params.careerId = careerId;
    }
    if (name && name.trim().length > 0) {
      params.name = name.trim();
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

    const { data } = await organizApi.get<PaginatedResourceResponse | any>(
      "/university/resource/agenda",
      { params }
    );

    const rawList = Array.isArray(data) ? data : data?.data || [];
    const meta =
      !Array.isArray(data) && data?.meta
        ? data.meta
        : {
            totalItems: rawList.length,
            totalPages: 1,
            currentPage: page,
            limit,
          };

    const resources = rawList.map(ResourceAdapter.toDomain);

    return { resources, meta };
  } catch (error) {
    console.error("Error al obtener la información de los recursos:", error);
    toast.error("No se pudo obtener la información de los recursos");
    return {
      resources: [],
      meta: { totalItems: 0, totalPages: 1, currentPage: page || 1, limit: limit || 10 },
    };
  }
};