export type EvaluationType = 'PARTIAL' | 'TP' | 'FINAL' | 'PROJECT' | 'CHALLENGE';

export class AcademicEvaluation {
  public id: string;
  public enrollmentId: string;
  public type: EvaluationType;
  public date: Date;
  public status: string;
  public topics: string | null;
  public grade: number | null;
  public reflection: string | null;

  public subjectName?: string;
  public careerName?: string;

  constructor(
    id: string,
    enrollmentId: string,
    type: EvaluationType,
    date: Date,
    status: string,
    topics: string | null = null,
    grade: number | null = null,
    reflection: string | null = null,
    subjectName?: string,
    careerName?: string
  ) {
    this.id = id;
    this.enrollmentId = enrollmentId;
    this.type = type;
    this.date = date;
    this.status = status;
    this.topics = topics;
    this.grade = grade;
    this.reflection = reflection;
    this.subjectName = subjectName;
    this.careerName = careerName;
  }

  get formattedDate(): string {
    try {
      return this.date.toLocaleDateString('es-AR', { day: 'numeric', month: 'long', timeZone: 'UTC' });
    } catch {
      return 'Fecha sin definir';
    }
  }

  get daysUntil(): number {
    try {
      const today = new Date();
      const todayUtc = Date.UTC(today.getFullYear(), today.getMonth(), today.getDate());
      const d = new Date(this.date);
      const examUtc = Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate());

      const diffTime = examUtc - todayUtc;
      return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    } catch {
      return 0;
    }
  }

  get typeLabel(): string {
    const labels: Record<EvaluationType, string> = {
      PARTIAL: 'Parcial',
      TP: 'Trabajo Práctico',
      FINAL: 'Final',
      PROJECT: 'Proyecto',
      CHALLENGE: 'Desafío'
    };
    return labels[this.type] || 'Examen';
  }

  get statusLabel(): string {
    const labels: Record<string, string> = {
      PENDING: 'Pendiente',
      PASSED: 'Aprobado',
      FAILED: 'Desaprobado',
    };
    return labels[this.status] || 'Pendiente';
  }
}