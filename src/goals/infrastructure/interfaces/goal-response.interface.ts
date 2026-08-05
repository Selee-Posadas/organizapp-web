import type { GoalStatus, GoalTaskItem, GoalType } from "@/goals/domain/entities/goal.entity";

export interface GoalResponse {
    id: string;
    title: string;
    description: string | null;
    type: GoalType;
    status: GoalStatus;
    startDate: string;
    targetDate: string | null;
    createdAt: string;
    updatedAt: string;
    tasks: GoalTaskItem[];
    userId?: string;
}