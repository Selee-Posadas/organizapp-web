import type { Schedule } from "./schedule.entity";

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
  public subjectLevel?: number;
  public finalGrade?: number | null;
  public createdAt?: Date;

  public regularMinGrade?: number | null;
  public promotionMinGrade?: number | null;
  public passingConditions?: string | null;

  public subjectName?: string;
  public careerName?: string;
  public careerId?: string;
  public statusLabel?: string;
  public colorTag?: string;
  public schedules: Schedule[] = [];
  public prerequisites: { id: string; name: string }[] = []

  constructor(
    id: string,
    userId: string,
    subjectId: string,
    status: EnrollmentStatus,
    academicYear: number,
    subjectLevel: number,
    finalGrade?: number | null,
    createdAt?: Date,

    regularMinGrade?: number | null,
    promotionMinGrade?: number | null,
    passingConditions?: string | null,

    subjectName?: string,
    careerName?: string,
    careerId?: string,

    statusLabel?: string,
    colorTag?: string,
    schedules: Schedule[] = [],
    prerequisites: { id: string; name: string }[] = []
  ) {

    this.id = id;
    this.userId = userId;
    this.subjectId = subjectId;
    this.status = status;
    this.academicYear = academicYear;
    this.subjectLevel = subjectLevel;
    this.finalGrade = finalGrade;
    this.createdAt = createdAt;

    this.regularMinGrade = regularMinGrade;
    this.promotionMinGrade = promotionMinGrade;
    this.passingConditions = passingConditions;

    this.subjectName = subjectName;
    this.careerName = careerName;
    this.careerId = careerId;
    this.statusLabel = statusLabel;
    this.colorTag = colorTag;
    this.schedules = schedules;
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
    if(this.status === 'PROMOTED' || this.status === 'APPROVED') return true;
    return false;
  }

}