import { AcademicEvaluation, type EvaluationType } from "../../domain/entities/academic-evaluation.entity";
import type { EvaluationResponse } from "../interfaces/evaluation-response.interface";

export class AcademicEvaluationAdapter {
  static toDomain(resp: EvaluationResponse): AcademicEvaluation {
    return new AcademicEvaluation(
      resp.id,
      resp.enrollmentId,
      resp.type as EvaluationType,
      new Date(resp.date),
      resp.status,
      resp.topics ?? null,
      resp.grade ?? null,
      resp.reflection ?? null,
      resp.subjectName,
      resp.careerName
    );
  }
}