export interface EnrollmentResponse {
    id:           string;
    status:       string;
    academicYear: number;
    finalGrade:   null | null;
    subjectName:  string;
    careerName:   string;
    prerequisites: { id: string; name: string }[];
}
