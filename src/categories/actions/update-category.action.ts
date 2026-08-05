import { organizApi } from "@/api/organizapi";
import { Category } from "@/categories/domain/entities/category.entity";
import { CategoryAdapter } from "../infrastructure/adapters/category.adapter";
import type { CategoryResponse } from "../infrastructure/interfaces/category-response.interface";
import { toast } from "sonner";

export type UpdateCategoryInput =
  | { id: string; payload: Partial<Omit<Category, "id" | "createdAt" | "userId">> }
  | (Partial<Category> & { id: string });

export const updateCategoryAction = async (
  input: UpdateCategoryInput
): Promise<Category | null> => {
  try {
    const id = "payload" in input && input.payload ? input.id : input.id;
    const rawPayload =
      "payload" in input && input.payload ? input.payload : { ...input };

    const nullableFields = ["icon", "color", "careerId"];

    const sanitizedPayload = Object.entries(rawPayload).reduce(
      (acc, [key, value]) => {
        if (key === "id") return acc;
        if (value === undefined) return acc;

        if (nullableFields.includes(key) && (value === "" || value === null)) {
          acc[key] = null;
        } else if (value !== "") {
          acc[key] = value;
        }

        return acc;
      },
      {} as Record<string, unknown>
    );

    const { data } = await organizApi.patch<{ category?: CategoryResponse } & CategoryResponse>(
      `/category/${id}`,
      sanitizedPayload
    );

    const categoryData = data.category ?? data;

    return CategoryAdapter.toDomain(categoryData);
  } catch (error) {
    const msg =
      error instanceof Error
        ? error.message
        : "No se pudo actualizar la categoría";
    toast.error(msg);
    throw error;
  }
};