export type TaskPriority = 'URGENT' | 'HIGH' | 'MEDIUM' | 'LOW';
export type TaskStatus = 'PENDING' | 'COMPLETED' | 'IN_PROGRESS' | 'DONE';
export type EnergyLevel = 'HIGH' | 'MEDIUM' | 'LOW';

export class Task {
    public id: string;
    public title: string;
    public description: string | null;
    public status: TaskStatus;
    public priority: TaskPriority;
    public energyRequired: EnergyLevel;
    public userId: string;
    public goalId: string | null;
    public categoryId: string | null;
    public enrollmentId: string | null;
    public dueDate: Date | null;
    public startTime: string | null;
    public endTime: string | null;
    public createdAt: Date = new Date();
    // Campos provenientes del ViewModel para la UI
    public colorTag?: string;
    public statusLabel?: string;
    public isUrgent?: boolean;
    public formattedDueDate?: string;
    public subjectName?: string;
    public careerName?: string;
    public categoryType?: string | null;

    constructor(
        id: string,
        title: string,
        description: string | null = null,
        status: TaskStatus = 'PENDING',
        priority: TaskPriority = 'MEDIUM',
        energyRequired: EnergyLevel = 'MEDIUM',
        userId: string,
        goalId: string | null = null,
        categoryId: string | null = null,
        enrollmentId: string | null = null,
        dueDate: Date | null = null,
        startTime: string | null = null,
        endTime: string | null = null,
        createdAt: Date = new Date(),
        colorTag?: string,
        statusLabel?: string,
        isUrgent?: boolean,
        formattedDueDate?: string,
        subjectName?: string,
        careerName?: string,
        categoryType?: string | null
    ) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.status = status;
        this.priority = priority;
        this.energyRequired = energyRequired;
        this.userId = userId;
        this.goalId = goalId;
        this.categoryId = categoryId;
        this.enrollmentId = enrollmentId;
        this.dueDate = dueDate;
        this.startTime = startTime;
        this.endTime = endTime;
        this.createdAt = createdAt;
        this.colorTag = colorTag;
        this.statusLabel = statusLabel;
        this.isUrgent = isUrgent;
        this.formattedDueDate = formattedDueDate;
        this.subjectName = subjectName;
        this.careerName = careerName;
        this.categoryType = categoryType;

        if (!title || title.length < 3) throw new Error('El titulo de la tarea es muy corto')
    }

    getTaskPriority() {
        const priorityLabels: Record<TaskPriority, string> = {
            'URGENT': 'Urgente',
            'HIGH': 'Alta',
            'MEDIUM': 'Media',
            'LOW': 'Baja'
        }
        return priorityLabels[this.priority]
    }

    getTaskEnergyRequired() {
        const energyLabels: Record<EnergyLevel, string> = {
            'HIGH': 'Alta',
            'MEDIUM': 'Media',
            'LOW': 'Baja'
        }
        return energyLabels[this.energyRequired]
    }

    getTaskTimeRange() {
        if (!this.startTime && !this.endTime) return null;
        if (this.startTime && !this.endTime) return `A las ${this.startTime}`;
        return `${this.startTime} - ${this.endTime}`
    }

    static getStatusLabel(status: TaskStatus | string): string {
        const statusLabels: Record<string, string> = {
            PENDING: "Pendiente",
            IN_PROGRESS: "En progreso",
            DONE: "Completada",
            COMPLETED: "Completada",
        };
        return statusLabels[status] ?? status;
    }

    getTaskStatus(): string {
        return Task.getStatusLabel(this.status);
    }


}