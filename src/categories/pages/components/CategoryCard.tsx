import React from "react";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Category, type CategoryType } from "@/categories/domain/entities/category.entity";
import { Trash2, Edit3 } from "lucide-react";
import { CustomBadge, type ColorsVariantBadge } from "@/components/custom/CustomBagdge";
import { CustomIcon } from "@/components/custom/CustomIcon";

interface CategoryCardProps {
  category: Category;
  onEdit: (category: Category) => void;
  onDelete: (id: string) => void;
  onClick?: () => void;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
  category,
  onEdit,
  onDelete,
  onClick,
}) => {
  const getTypeBadgeClass = (type: CategoryType | string): ColorsVariantBadge => {
    switch (type) {
      case "UNIVERSITY":
        return "ACCENT_PRIMARY";
      case "FINANCE":
        return "ACCENT_SECONDARY";
      case "TASK":
        return "ACCENT_TERTIARY";
      case "HABIT":
        return "ACCENT_NINTH";
      case "HEALTH":
        return "ACCENT_SIXTH";
      default:
        return "ACCENT_TWELFTH";
    }
  };

  return (
    <Card
      onClick={onClick}
      className="bg-surface border-2 border-black shadow-[4px_4px_0px_0px_rgba(0,0,0,1)] hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-[3px_3px_0px_0px_rgba(0,0,0,1)] transition-all cursor-pointer group flex flex-col justify-between h-full overflow-hidden p-0"
    >
      <CardHeader className="p-3! space-y-0 shrink-0 border-b-1 border-gray-300">
        <div className="flex items-center justify-between gap-2.5 w-full">
          <CustomBadge
            bgColor={getTypeBadgeClass(category.type)}
            label={category.getCategoryTypeName()}
            className="text-[9px]"
          />

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onEdit(category);
              }}
              title="Editar categoría"
              className="p-1 border-2 border-black bg-white hover:bg-amber-200 transition-colors shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] cursor-pointer text-black"
            >
              <Edit3 className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onDelete(category.id);
              }}
              title="Eliminar categoría"
              className="p-1 border-2 border-black bg-red-100 hover:bg-red-500 hover:text-white transition-colors shadow-[1.5px_1.5px_0px_0px_rgba(0,0,0,1)] cursor-pointer text-red-700"
            >
              <Trash2 className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </CardHeader>

      <CardContent className="p-4! flex-1 flex items-center gap-3.5 bg-white mb-5">
        <div
          className="w-12 h-12 shrink-0 border-2 border-black rounded-none flex items-center justify-center shadow-[2px_2px_0px_0px_rgba(0,0,0,1)] text-black"
          style={{ backgroundColor: category.color || "var(--accent-primary)" }}
        >
          <CustomIcon iconName={category.icon} className="w-6 h-6 stroke-[2.5]" />
        </div>

        <div className="flex flex-col min-w-0 flex-1">
          <h3
            className="text-base font-black uppercase tracking-tight truncate text-black leading-snug"
            title={category.name}
          >
            {category.name}
          </h3>
          <p className="text-[11px] font-bold text-gray-500 italic mt-0.5 truncate">
            Categoría de {category.getCategoryTypeName().toLowerCase()}
          </p>
        </div>
      </CardContent>
    </Card>
  );
};