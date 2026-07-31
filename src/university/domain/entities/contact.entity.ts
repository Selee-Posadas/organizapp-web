export type ContactRule = 'PROFESSOR' | 'TUTOR' | 'PEER';

export class Contact {
  public id: string;
  public enrollmentId: string;
  public name: string;
  public role: ContactRule;
  public email: string | null;
  public phone: string | null;
  public whatsappLink: string | null;
  public notes: string | null;
  public subjectName?: string;

  constructor(
    id: string,
    enrollmentId: string = '',
    name: string,
    role: ContactRule,
    email: string | null = null,
    phone: string | null = null,
    whatsappLink: string | null = null,
    notes: string | null = null,
    subjectName?: string
  ) {
    this.id = id;
    this.enrollmentId = enrollmentId;
    this.name = name;
    this.role = role;
    this.email = email;
    this.phone = phone;
    this.whatsappLink = whatsappLink;
    this.notes = notes;
    this.subjectName = subjectName;

    if (!name || name.length < 2) {
      throw new Error('Contact name is too short');
    }
  }

  get roleLabel(): string {
    const labels: Record<ContactRule, string> = {
      PROFESSOR: 'Profesor/a',
      TUTOR: 'Tutor/a',
      PEER: 'Compañero/a'
    };
    return labels[this.role] || this.role;
  }

  get hasContactInfo(): boolean {
    return !!(this.email || this.phone || this.whatsappLink);
  }
}