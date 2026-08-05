import type { Category } from "@/categories/domain/entities/category.entity";
import { Task } from "@/tasks/domain/entities/task.entity";

export interface TaskCategoryMap {
  taskId: string;
  categoryId: string | null;
  categoryName: string;
}


export const getTasksWithCategoryNames = (
  tasks: Task[],
  categories: Category[] = []
): TaskCategoryMap[] => {
  const categoryMap = new Map(categories.map((cat) => [cat.id, cat.name]));

  return tasks.map((task) => ({
    taskId: task.id,
    categoryId: task.categoryId,
    categoryName: task.categoryId
      ? categoryMap.get(task.categoryId) ?? "Sin categoría"
      : "Sin categoría",
  }));
};

export const getTaskCategoryName = (
  categoryId: string | null,
  categories: Category[] = []
): string => {
  if (!categoryId) return "Sin categoría";

  const foundCategory = categories.find((cat) => cat.id === categoryId);
  return foundCategory ? foundCategory.name : "Sin categoría";
};