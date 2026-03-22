export interface SubjectResponse {
    id:           string;
    careerId:     string;
    name:         string;
    yearLevel:    number;
    semester:     number;
    credits:      number;
    correlatives: Correlative[];
}

export interface Correlative {
    requiredSubjectId: string;
    name:              string;
    type:              string;
}


