import { organizApi } from "@/api/organizapi";
import { Category, type CategoryType } from "@/categories/domain/entities/category.entity";
import { CategoryAdapter } from "../infrastructure/adapters/category.adapter";
import type { CategoryResponse } from "../infrastructure/interfaces/category-response.interface";
import { toast } from "sonner";

export interface GetCategoriesFilters {
  type?: CategoryType | string;
  careerId?: string;
}

export const getCategoriesAction = async (
  filters: GetCategoriesFilters = {}
): Promise<Category[]> => {
  try {
    const params: Record<string, string> = {};
    if (filters.type) params.type = filters.type;
    if (filters.careerId) params.careerId = filters.careerId;

    const { data } = await organizApi.get<CategoryResponse[]>("/category", {
      params: Object.keys(params).length > 0 ? params : undefined,
    });

    return (data || []).map(CategoryAdapter.toDomain);
  } catch (error) {
    console.error("Error al obtener categorías:", error);
    toast.error("No se pudieron obtener las categorías");
    return [];
  }
};