export type EvaluationType = 'PARTIAL' | 'TP' | 'FINAL' | 'PROJECT';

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
    return this.date.toLocaleDateString('es-AR', { day: 'numeric', month: 'long' });
  }

  get daysUntil(): number {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const examDate = new Date(this.date);
    examDate.setHours(0, 0, 0, 0);
    
    const diffTime = examDate.getTime() - today.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  }


  get typeLabel(): string {
    const labels: Record<EvaluationType, string> = {
      PARTIAL: 'Parcial',
      TP: 'Trabajo Práctico',
      FINAL: 'Final',
      PROJECT: 'Proyecto'
    };
    return labels[this.type];
  }
}