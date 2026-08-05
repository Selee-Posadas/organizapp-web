import type { CategoryType } from "@/categories/domain/entities/category.entity";

export interface CategoryResponse {
    id: string;
    name: string;
    icon?: string;
    color?: string | null;
    type: CategoryType;
    userId: string;
    careerId?: string | null;
    createdAt: string;
}
