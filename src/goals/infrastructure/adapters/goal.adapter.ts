import type { GoalResponse } from "@/goals/actions";
import { Goal, type GoalStatus, type GoalType } from "@/goals/domain/entities/goal.entity";

export class GoalAdapter{
    static toDomain(resp: GoalResponse): Goal{
        return new Goal(
            resp.id,
            resp.title,
            resp.description ?? null,
            (resp.type as GoalType) ?? 'DAILY',
            (resp.status as GoalStatus) ?? 'IN_PROGRESS',
            resp.startDate ? new Date(resp.startDate) : new Date(),
            resp.targetDate ? new Date(resp.targetDate) : null,
            new Date(resp.createdAt),
            new Date(resp.updatedAt),
            resp.tasks ?? []
        )
    }
}