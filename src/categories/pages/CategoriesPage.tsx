import React, { useState, useMemo } from "react";
import { Search, Plus } from "lucide-react";
import { CustomHeader } from "@/components/custom/CustomHeader";
import CustomSpinner from "@/components/custom/CustomSpinner";
import { CustomFilter } from "@/components/custom/CustomFilter";
import { useCategories } from "@/categories/hooks/useCategories";
import { useCategoryStore } from "@/categories/store/useCategoryStore";
import { CategoryCard } from "./components/CategoryCard";
import { CategoryModal } from "./components/CategoryModal";
import { DeleteCategoryModal } from "./components/DeleteCategoryModal";
import { getCategoryTypeOptions } from "../infrastructure/helpers/getCategoryOptions.helpers";

export const CategoriesPage: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [typeFilter, setTypeFilter] = useState<string>("ALL");

  const { openCreateCategory, openEditCategory, openDeleteCategory } = useCategoryStore();
  const { data: categories = [], isLoading } = useCategories();

  const typePillOptions = useMemo(() => {
    return getCategoryTypeOptions(categories);
  }, [categories]);

  const filteredCategories = useMemo(() => {
    return categories.filter((cat) => {
      const matchesType = typeFilter === "ALL" || cat.type === typeFilter;
      const matchesSearch =
        !searchTerm.trim() ||
        cat.name.toLowerCase().includes(searchTerm.toLowerCase());

      return matchesType && matchesSearch;
    });
  }, [categories, searchTerm, typeFilter]);

  return (
    <div className="p-4 sm:p-6 md:p-8 space-y-8 bg-[var(--color-bg)] text-[var(--color-text)] min-h-screen">
      <CustomHeader
        title="Categorías"
        description="Gestiona las categorías globales de tus tareas, materias, gastos y hábitos"
        colorHeader="accent-secondary"
        icon={<Plus className="w-5 h-5" />}
        buttonAction={openCreateCategory}
        colorButton="accent-primary"
        sizeButton={12}
      />

      <CustomFilter
        searchIcon={Search}
        searchPlaceholder="Buscar categoría por nombre..."
        searchValue={searchTerm}
        onSearchChange={setSearchTerm}
        pillsLabel="Módulo:"
        pillOptions={typePillOptions}
        selectedPill={typeFilter}
        onPillSelect={setTypeFilter}
      />

      {isLoading ? (
        <div className="py-16 flex justify-center">
          <CustomSpinner />
        </div>
      ) : filteredCategories.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredCategories.map((category) => (
            <CategoryCard
              key={category.id}
              category={category}
              onEdit={(c) => openEditCategory(c.id)}
              onDelete={(id) => openDeleteCategory(id)}
            />
          ))}
        </div>
      ) : (
        <div className="bg-surface border-4 border-black p-12 text-center shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
          <p className="text-base font-black uppercase text-black/60 italic">
            No se encontraron categorías
          </p>
          <button
            type="button"
            onClick={() => {
              setSearchTerm("");
              setTypeFilter("ALL");
            }}
            className="mt-4 px-4 py-2 bg-white border-2 border-black font-black uppercase text-xs shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
          >
            Limpiar Filtros
          </button>
        </div>
      )}

      <CategoryModal />
      <DeleteCategoryModal />
    </div>
  );
};