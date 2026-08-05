export type GoalStatus = 'IN_PROGRESS' | 'ACHIEVED' | 'COMPLETED' | 'CANCELLED';
export type GoalType = 'DAILY' | 'WEEKLY' | 'MONTHLY' | 'ANNUAL';



export interface GoalTaskCategory {
  id: string;
  name: string;
  color?: string | null;
  icon?: string | null;
}

export interface GoalTaskItem {
  id: string;
  title: string;
  status: string;
  dueDate?: Date | null;
  category?: GoalTaskCategory | null;
}

export class Goal{
    public id: string;
    public title: string;
    public description: string | null;
    public type: GoalType;
    public status: GoalStatus;
    public startDate: Date;
    public targetDate: Date | null;
    public createdAt: Date;
    public updatedAt: Date;
    public tasks: GoalTaskItem[];

    constructor(
        id: string,
        title: string,
        description: string | null,
        type: GoalType,
        status: GoalStatus,
        startDate: Date,
        targetDate: Date | null,
        createdAt: Date,
        updatedAt: Date,
        tasks: GoalTaskItem[]
    ) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.type = type;
        this.status = status;
        this.startDate = startDate;
        this.targetDate = targetDate;
        this.createdAt = createdAt;
        this.updatedAt = updatedAt;
        this.tasks = tasks;

        if (!title || title.length < 3) throw new Error ('El titulo de la meta es muy corto')
    }

    getGoalType() {
        const typeLabels: Record<GoalType, string> = {
            'DAILY': 'Diaria',
            'WEEKLY': 'Semanal',
            'MONTHLY': 'Mensual',
            'ANNUAL': 'Anual'
        }
        return typeLabels[this.type]
    }

    getGoalStatus() {
        const statusLabels: Record<GoalStatus, string> = {
            'IN_PROGRESS': 'En progreso',
            'ACHIEVED': 'Lograda',
            'COMPLETED': 'Completada',
            'CANCELLED': 'Cancelada'
        }
        return statusLabels[this.status]
    }

    getGoalStartDate() {
        return this.startDate.toLocaleDateString('es-AR',{
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            timeZone: 'UTC'
        })
    }

    getGoalTargetDate() {
        return this.targetDate?.toLocaleDateString('es-AR', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            timeZone: 'UTC'
        })
    }

    getGoalProgress() {
        const totalTasks = this.tasks.length;
        if (totalTasks === 0) return 0;
        
        const completedTasks = this.tasks.filter(
            task => task.status === 'DONE' || task.status === 'COMPLETED'
        ).length;
        return Math.round((completedTasks / totalTasks) * 100);
    }

    getGoalTasks() {
        return this.tasks
    }
    

}