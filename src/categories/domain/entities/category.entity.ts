export type CategoryType = 'TASK' | 'UNIVERSITY' | 'FINANCE' | 'HABIT' | 'HEALTH';

export class Category {
    public id: string;
    public name: string;
    public icon: string | null;
    public color: string | null;
    public type: CategoryType;
    public userId: string;
    public careerId: string | null;
    public createdAt: Date = new Date();
    constructor(
        id: string,
        name: string,
        icon: string | null,
        color: string | null,
        type: CategoryType,
        userId: string,
        careerId: string | null,
        createdAt: Date = new Date()
    ) {
        this.id = id;
        this.name = name;
        this.icon = icon;
        this.color = color;
        this.type = type;
        this.userId = userId;
        this.careerId = careerId;
        this.createdAt = createdAt;
        if (!name || name.length < 1) throw new Error('El nombre de la categoría es requerido');
    }

    static getTypeLabel(type: CategoryType | string): string {
        const typeNames: Record<CategoryType, string> = {
            TASK: 'Tarea',
            UNIVERSITY: 'Universidad',
            FINANCE: 'Finanzas',
            HABIT: 'Hábito',
            HEALTH: 'Bienestar',
        };
        return typeNames[type as CategoryType] ?? type;
    }

    getCategoryTypeName(): string {
        return Category.getTypeLabel(this.type);
    }


}