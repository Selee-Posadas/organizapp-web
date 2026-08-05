import type { TaskPriority, TaskStatus, EnergyLevel } from "@/tasks/domain/entities/task.entity";

export interface TaskResponse {
    id: string;
    title: string;
    description: string | null;
    status: TaskStatus;
    priority: TaskPriority;
    energyRequired: EnergyLevel;
    userId: string;
    goalId: string | null;
    categoryId: string | null;
    enrollmentId: string | null;
    dueDate: string | null;
    startTime: string | null;
    endTime: string | null;
    createdAt: string;
}