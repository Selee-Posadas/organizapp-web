import { Task, type EnergyLevel, type TaskPriority, type TaskStatus } from "@/tasks/domain/entities/task.entity";
import type { TaskResponse } from "../interfaces/task-response.interface";

export class TaskAdapter{
    static toDomain(resp: TaskResponse): Task{
        return new Task(
            resp.id,
            resp.title,
            resp.description ?? null,
            (resp.status as TaskStatus) ?? 'PENDING',
            (resp.priority as TaskPriority) ?? 'LOW',
            (resp.energyRequired as EnergyLevel) ?? 'MEDIUM',
            resp.userId ?? '',
            resp.goalId ?? null,
            resp.categoryId ?? null,
            resp.enrollmentId ?? null,
            resp.dueDate ? new Date(resp.dueDate) : null,
            resp.startTime ?? null,
            resp.endTime ?? null,
            resp.createdAt ? new Date(resp.createdAt) : new Date(),
            resp.colorTag,
            resp.statusLabel,
            resp.isUrgent,
            resp.formattedDueDate,
            resp.subjectName,
            resp.careerName,
            resp.categoryType
        )
    }
}