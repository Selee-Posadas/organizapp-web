import React from "react";
import { useForm, useWatch } from "react-hook-form";
import { Button } from "@/components/ui/button";
import { CustomModal } from "@/components/custom/CustomModal";
import { useCategoryStore } from "@/categories/store/useCategoryStore";
import { useCategories, useCreateCategory, useUpdateCategory } from "@/categories/hooks/useCategories";
import { Category, type CategoryType } from "@/categories/domain/entities/category.entity";
import { toast } from "sonner";
import { CustomIcon } from "@/components/custom/CustomIcon";

export interface CategoryFormData {
  name: string;
  type: CategoryType;
  color?: string;
  icon?: string;
}

const COLOR_PRESETS = [
  "#FFCDD2", "#F8BBD0", "#E1BEE7", "#D1C4E9",
  "#C5CAE9", "#BBDEFB", "#B2EBF2", "#B2DFDB",
  "#C8E6C9", "#DCEDC8", "#FFF9C4", "#FFE082",
];

const ICON_PRESETS = [
  "Tag", "BookOpen", "Wallet", "CheckSquare",
  "Target", "Heart", "Sparkles", "GraduationCap",
  "Smile", "Briefcase", "Dumbbell", "Calendar",
];

const CATEGORY_TYPES: CategoryType[] = ["TASK", "UNIVERSITY", "FINANCE", "HABIT", "HEALTH"];

export const CategoryModal: React.FC = () => {
  const {
    isCreateCategoryOpen,
    isEditCategoryOpen,
    editingCategoryId,
    closeCreateCategory,
    closeEditCategory,
  } = useCategoryStore();

  const isOpen = isCreateCategoryOpen || isEditCategoryOpen;
  const isEditing = Boolean(isEditCategoryOpen && editingCategoryId);

  const { data: categories = [] } = useCategories();
  const createCategoryMutation = useCreateCategory();
  const updateCategoryMutation = useUpdateCategory();

  const categoryToEdit = categories.find((c) => c.id === editingCategoryId);

  const {
    register,
    handleSubmit,
    reset,
    setValue,
    control,
    formState: { errors },
  } = useForm<CategoryFormData>({
    values: isEditing && categoryToEdit
      ? {
        name: categoryToEdit.name,
        type: categoryToEdit.type,
        color: categoryToEdit.color || "#FFE082",
        icon: categoryToEdit.icon || "Tag",
      }
      : {
        name: "",
        type: "TASK",
        color: "#FFE082",
        icon: "Tag",
      },
  });

  const selectedColor = useWatch({ control, name: "color" });
  const selectedIcon = useWatch({ control, name: "icon" });

  const handleClose = () => {
    if (isEditing) closeEditCategory();
    else closeCreateCategory();
    reset();
  };

  const handleFormSubmit = async (data: CategoryFormData) => {
    try {
      if (isEditing && editingCategoryId) {
        await updateCategoryMutation.mutateAsync({
          id: editingCategoryId,
          payload: data,
        });
        toast.success("Categoría actualizada correctamente");
      } else {
        await createCategoryMutation.mutateAsync(data);
        toast.success("Categoría creada correctamente");
      }
      handleClose();
    } catch (error) {
      console.error("Error al guardar categoría:", error);
    }
  };

  if (!isOpen) return null;

  const isSubmitting = createCategoryMutation.isPending || updateCategoryMutation.isPending;

  return (
    <CustomModal
      isOpen={isOpen}
      onClose={handleClose}
      title={isEditing ? "Editar Categoría" : "Nueva Categoría"}
      onSubmit={handleSubmit(handleFormSubmit)}
      actions={
        <>
          <Button
            type="submit"
            disabled={isSubmitting}
            className="flex-1 bg-(--accent-mint) border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
          >
            {isSubmitting ? "Guardando..." : isEditing ? "Guardar Cambios" : "Crear Categoría"}
          </Button>
          <Button
            type="button"
            onClick={handleClose}
            className="bg-white border-4 border-black font-black uppercase text-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:shadow-none transition-all cursor-pointer"
          >
            Cancelar
          </Button>
        </>
      }
    >
      <div className="space-y-4">
        {/* Nombre de la categoría */}
        <div className="space-y-1">
          <label htmlFor="category-name-input" className="text-[10px] font-black uppercase text-black block">
            Nombre de la Categoría *
          </label>
          <input
            id="category-name-input"
            type="text"
            {...register("name", {
              required: "El nombre es obligatorio",
              minLength: { value: 2, message: "Mínimo 2 caracteres" },
            })}
            placeholder="Ej: Trabajos Prácticos, Gastos Fijos..."
            className="w-full border-4 border-black p-3 font-bold text-black bg-white outline-none"
          />
          {errors.name && <span className="text-[10px] text-red-600 font-bold block">{errors.name.message}</span>}
        </div>

        {/* Tipo de Módulo consumiendo el método estático de la Entidad */}
        <div className="space-y-1">
          <label htmlFor="category-type-select" className="text-[10px] font-black uppercase text-black block">
            Módulo Asignado
          </label>
          <select
            id="category-type-select"
            {...register("type")}
            className="w-full border-4 border-black p-2.5 font-bold bg-white text-black outline-none cursor-pointer"
          >
            {CATEGORY_TYPES.map((typeKey) => (
              <option key={typeKey} value={typeKey}>
                {Category.getTypeLabel(typeKey)}
              </option>
            ))}
          </select>
        </div>

        {/* Selector de Ícono Preset */}
        <div className="space-y-1">
          <label className="text-[10px] font-black uppercase text-black block">Ícono Representativo</label>
          <div className="flex flex-wrap gap-2 pt-1">
            {ICON_PRESETS.map((iconName) => (
              <button
                key={iconName}
                type="button"
                onClick={() => setValue("icon", iconName)}
                className={`w-9 h-9 border-2 border-black flex items-center justify-center shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer ${selectedIcon === iconName
                    ? "bg-(--accent-primary) scale-110 font-black"
                    : "bg-white hover:bg-gray-100"
                  }`}
                title={iconName}
              >
                <CustomIcon iconName={iconName} className="w-5 h-5 stroke-[2.5]" />
              </button>
            ))}
          </div>
        </div>

        {/* Selector de Color Preset */}
        <div className="space-y-1">
          <label className="text-[10px] font-black uppercase text-black block">Color Representativo</label>
          <div className="flex flex-wrap gap-2 pt-1">
            {COLOR_PRESETS.map((hex) => (
              <button
                key={hex}
                type="button"
                onClick={() => setValue("color", hex)}
                className={`w-7 h-7 border-2 border-black shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer ${selectedColor === hex ? "scale-110 ring-2 ring-black font-black" : "hover:scale-105"
                  }`}
                style={{ backgroundColor: hex }}
              />
            ))}
          </div>
        </div>
      </div>
    </CustomModal>
  );
};