import { organizApi } from "@/api/organizapi";
import { Category } from "@/categories/domain/entities/category.entity";
import { CategoryAdapter } from "../infrastructure/adapters/category.adapter";
import type { CategoryResponse } from "../infrastructure/interfaces/category-response.interface";
import { toast } from "sonner";

export type CreateCategoryInput = Partial<Omit<Category, "id" | "createdAt" | "userId">> & {
  name: string;
};

export const createCategoryAction = async (
  input: CreateCategoryInput
): Promise<Category | null> => {
  try {
    const sanitizedPayload = Object.entries(input).reduce(
      (acc, [key, value]) => {
        if (value !== "" && value !== null && value !== undefined) {
          acc[key] = value;
        }
        return acc;
      },
      {} as Record<string, unknown>
    );

    const { data } = await organizApi.post<{ category?: CategoryResponse } & CategoryResponse>(
      "/category",
      sanitizedPayload
    );

    const categoryData = data.category ?? data;

    return CategoryAdapter.toDomain(categoryData);
  } catch (error) {
    const msg =
      error instanceof Error ? error.message : "No se pudo crear la categoría";
    toast.error(msg);
    throw error;
  }
};