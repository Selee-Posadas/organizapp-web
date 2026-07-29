import { useQuery } from "@tanstack/react-query";
import { getEnrollmentsAction } from "../actions/get-enrollments.actions";
import type { EnrollmentStatus } from "../domain/entities/enrollment.entity";

interface Options {
  status?: EnrollmentStatus;
  year?: number;
  careerId?: string;
  subjectId?: string;
  withDetails?: boolean;
}

export const useEnrollments = (options: Options = {}) => {
  const { status, year, careerId, subjectId, withDetails = true } = options;

  return useQuery({
    queryKey: ['enrollments', { status, year, careerId, subjectId, withDetails }],
    queryFn: () => getEnrollmentsAction({ status, year, careerId, subjectId, withDetails }),
    staleTime: 1000 * 60 * 5,
  });
};