export type ScheduleType = 'THEORY' | 'PRACTICE';

export class Schedule {
  public id: string;
  public enrollmentId: string;
  public dayOfWeek: number;
  public startTime: string;
  public endTime: string;
  public type: ScheduleType;
  public location: string | null;
  public subjectName?: string;
  public careerName?: string;

  constructor(
    id: string,
    enrollmentId: string,
    dayOfWeek: number,
    startTime: string,
    endTime: string,
    type: ScheduleType,
    location: string | null = null,
    subjectName?: string,
    careerName?: string
  ) {
    this.id = id;
    this.enrollmentId = enrollmentId;
    this.dayOfWeek = dayOfWeek;
    this.startTime = startTime;
    this.endTime = endTime;
    this.type = type;
    this.location = location;
    this.subjectName = subjectName;
    this.careerName = careerName;

    if (dayOfWeek < 1 || dayOfWeek > 7) {
      throw new Error('Invalid day of week (must be between 1 and 7)');
    }
  }

  get dayName(): string {
    const days: Record<number, string> = {
      1: 'Lunes', 2: 'Martes', 3: 'Miércoles', 4: 'Jueves',
      5: 'Viernes', 6: 'Sábado', 7: 'Domingo'
    };
    return days[this.dayOfWeek] || 'Lunes';
  }


  get timeRange(): string {
    return `${this.startTime} - ${this.endTime}`;
  }
}