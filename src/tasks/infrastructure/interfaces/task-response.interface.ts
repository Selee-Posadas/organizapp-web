import type { TaskPriority, TaskStatus, EnergyLevel } from "@/tasks/domain/entities/task.entity";

export interface TaskResponse {
    id: string;
    title: string;
    description: string | null;
    status: TaskStatus | string;
    priority: TaskPriority | string;
    energyRequired: EnergyLevel | string;
    categoryType: string | null;
    categoryId: string | null;
    enrollmentId: string | null;
    subjectName?: string;
    careerName?: string;
    careerId?: string;
    colorTag: string;
    statusLabel: string;
    formattedDueDate: string;
    dueDate: string | null;
    startTime: string | null;
    endTime: string | null;
    isUrgent: boolean;
    userId?: string;
    goalId?: string | null;
    createdAt?: string;
}