import { Category } from "@/categories/domain/entities/category.entity";

export const getCategoryOptions = (categories: Category[] = []) => {
  return [
    { value: "", label: "Todas las categorías" },
    ...categories.map((cat) => ({
      value: cat.id,
      label: cat.name,
    })),
  ];
};

export const getCategoryTypeOptions = (categories: Category[] = []) => {
  const uniqueTypes = Array.from(new Set(categories.map((cat) => cat.type)));

  return [
    { id: "ALL", label: "Todas" },
    ...uniqueTypes.map((type) => ({
      id: type,
      label: Category.getTypeLabel(type),
    })),
  ];
};