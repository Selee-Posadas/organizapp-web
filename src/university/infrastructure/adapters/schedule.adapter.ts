import { Schedule, type ScheduleType } from "../../domain/entities/schedule.entity";
import type { ScheduleDetailsResponse } from "../interfaces/schedule-details-response.interface";

export class ScheduleAdapter {
  static toDomain(resp: ScheduleDetailsResponse): Schedule {
    return new Schedule(
      resp.id,
      resp.enrollmentId,
      resp.dayOfWeek,
      resp.startTime,
      resp.endTime,
      resp.type as ScheduleType,
      resp.location ?? null,
      resp.subjectName,
      resp.careerName
    );
  }
}