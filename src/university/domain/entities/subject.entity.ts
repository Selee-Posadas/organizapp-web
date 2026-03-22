import type { EnrollmentStatus } from "./enrollment.entity";

export type SubjectType = 0 | 1 | 2;

export interface SubjectCorrelativeInfo {
  requiredSubjectId: string;
  name?: string;
  type: EnrollmentStatus;
}

export class Subject {
  public id: string;
  public careerId: string;
  public name: string;
  public yearLevel: number;
  public semester: SubjectType;
  public credits: number;
  public correlatives: SubjectCorrelativeInfo[];

  constructor(
    id: string,
    careerId: string,
    name: string,
    yearLevel: number,
    semester: SubjectType,
    credits: number = 0,
    correlatives: SubjectCorrelativeInfo[] = []
  ) {
    this.id = id;
    this.careerId = careerId;
    this.name = name;
    this.yearLevel = yearLevel;
    this.semester = semester;
    this.credits = credits;
    this.correlatives = correlatives;


    if (yearLevel < 1) throw new Error('Year level must be positive');
    if (credits < 0) throw new Error('Credits cannot be negative');
    

    if (![0, 1, 2].includes(semester)) {
      throw new Error('Invalid semester type (0, 1 or 2)');
    }
  }


  get semesterLabel(): string {
    const labels: Record<number, string> = {
      0: 'Anual',
      1: '1° Cuatrimestre',
      2: '2° Cuatrimestre',
    };
    return labels[this.semester] || 'Anual';
  }
}