// src/categories/hooks/useCategories.ts

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { getCategoriesAction, type GetCategoriesFilters } from "../actions/get-categories.action";
import { createCategoryAction } from "../actions/create-category.action";
import { updateCategoryAction } from "../actions/update-category.action";
import { deleteCategoryAction } from "../actions/delete-category.action";
import type { CategoryType } from "@/categories/domain/entities/category.entity";

export const useCategories = (filters: GetCategoriesFilters | CategoryType = {}) => {

  const normalizedFilters: GetCategoriesFilters =
    typeof filters === "string" ? { type: filters } : filters;

  return useQuery({
    queryKey: ["categories", normalizedFilters],
    queryFn: () => getCategoriesAction(normalizedFilters),
    staleTime: 1000 * 60 * 5, 
  });
};

// 2. Hook para crear categoría
export const useCreateCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createCategoryAction,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
};

// 3. Hook para actualizar categoría
export const useUpdateCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateCategoryAction,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
};

// 4. Hook para eliminar categoría
export const useDeleteCategory = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (id: string) => deleteCategoryAction(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["categories"] });
      queryClient.invalidateQueries({ queryKey: ["tasks"] });
    },
  });
};