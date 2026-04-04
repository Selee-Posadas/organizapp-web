export type StudyType = 'CAREER' | 'COURSE' | 'WORKSHOP' | 'OTHER';

export const StudyTypeLabels: Record<StudyType, string> = {
  CAREER:   'Carrera',
  COURSE:   'Curso',
  WORKSHOP: 'Taller',
  OTHER:    'Otro'
};

export class Career {
  public id: string;
  public name: string;
  public userId: string;
  public institution: string | null;
  public type: StudyType;
  public whatsappGroup: string | null;
  public facultyContactInfo: string | null;

  constructor(
    id: string,
    name: string,
    userId: string,
    institution: string | null = null,
    type: StudyType = 'CAREER',
    whatsappGroup: string | null = null,
    facultyContactInfo: string | null = null
  ) {
    // 2. Asignación manual
    this.id = id;
    this.name = name;
    this.userId = userId;
    this.institution = institution;
    this.type = type;
    this.whatsappGroup = whatsappGroup;
    this.facultyContactInfo = facultyContactInfo;


    if (!name || name.length < 3) {
      throw new Error('Invalid career name: must be at least 3 characters long');
    }
  }

  get displayName(): string {
    return this.institution 
      ? `${this.name} (${this.institution})` 
      : this.name;
  }
}