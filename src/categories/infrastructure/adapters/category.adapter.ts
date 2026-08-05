import { Category, type CategoryType } from "@/categories/domain/entities/category.entity";
import type { CategoryResponse } from "../interfaces/category-response.interface";

export class CategoryAdapter {
    static toDomain(resp: CategoryResponse): Category {
        const parsedDate = resp.createdAt ? new Date(resp.createdAt) : new Date();
        const safeDate = isNaN(parsedDate.getTime()) ? new Date() : parsedDate;

        return new Category(
            resp.id,
            resp.name,
            resp.icon ?? null,
            resp.color ?? null,
            (resp.type as CategoryType) ?? 'TASK',
            resp.userId,
            resp.careerId ?? null,
            safeDate
        );
    }
};