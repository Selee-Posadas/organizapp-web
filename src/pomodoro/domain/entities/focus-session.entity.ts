export class FocusSession {
  id: string;
  userId: string;
  durationMinutes: number;
  completedAt: Date = new Date();
  entityType: string | null;
  entityId: string | null;

  constructor(
    id: string,
    userId: string,
    durationMinutes: number,
    completedAt: Date = new Date(),
    entityType: string | null = null,
    entityId: string | null = null
  ) {
    this.id = id;
    this.userId = userId;
    this.durationMinutes = durationMinutes;
    this.completedAt = completedAt;
    this.entityType = entityType;
    this.entityId = entityId;

    this.validate();
  }

  private validate() {
    if (!this.id || this.id.trim().length === 0)
      throw new Error('El id de la sesión es requerido');
    if (!this.userId || this.userId.trim().length === 0)
      throw new Error('El userId de la sesión es requerido');
    if (this.durationMinutes <= 0)
      throw new Error('La duración debe ser mayor a 0');
  }
}