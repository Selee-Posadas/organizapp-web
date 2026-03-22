import { useQuery } from "@tanstack/react-query";
import { getEnrollmentsAction } from "../actions/get-enrollments.actions";
import type { EnrollmentStatus } from "../domain/entities/enrollment.entity";

interface Options {
  status?: EnrollmentStatus;
  year?: number;
  withDetails?: boolean;
}

export const useEnrollments = (options: Options = {}) => {
  const { status, year, withDetails = true } = options;

  return useQuery({
    
    queryKey: ['enrollments', { status, year, withDetails }],
    queryFn: () => getEnrollmentsAction({ status, year, withDetails }),
    staleTime: 1000 * 60 * 5,
  });
};