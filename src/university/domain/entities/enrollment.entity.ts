export type EnrollmentStatus =
  | "ENROLLED"
  | "STUDYING"
  | "REGULAR"
  | "APPROVED"
  | "FAILED"
  | "PROMOTED"
  | "DROPPED";

export class Enrollment {
  public id: string;
  public userId: string;
  public subjectId: string;
  public status: EnrollmentStatus;
  public academicYear: number;
  public finalGrade?: number | null;
  public createdAt?: Date;

  public subjectName?: string; 
  public careerName?: string;
  public prerequisites: { id: string; name: string }[] = []

  constructor(
    id: string,
    userId: string,
    subjectId: string,
    status: EnrollmentStatus,
    academicYear: number,
    finalGrade?: number | null,
    createdAt?: Date,

    subjectName?: string,
    careerName?: string,
    prerequisites: { id: string; name: string }[] = []
  ) {

    this.id = id;
    this.userId = userId;
    this.subjectId = subjectId;
    this.status = status;
    this.academicYear = academicYear;
    this.finalGrade = finalGrade;
    this.createdAt = createdAt;
    
    this.subjectName = subjectName;
    this.careerName = careerName;

    this.prerequisites = prerequisites;

    this.validateGrade();
  }

  private validateGrade() {
    if (this.finalGrade !== undefined && this.finalGrade !== null) {
      if (this.finalGrade < 0 || this.finalGrade > 10) {
        throw new Error("Grade must be between 0 and 10");
      }
    }
  }

  public isApproved(): boolean {
    return this.status === "APPROVED";
  }
}