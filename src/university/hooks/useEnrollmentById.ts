import { useQuery } from "@tanstack/react-query";
import { getEnrollmentByIdAction } from "../actions/get-enrollment.action";

export const useEnrollmentById = (id: string | undefined) => {
  return useQuery({
    queryKey: ['enrollment', id],
    queryFn: () => getEnrollmentByIdAction(id!),
    enabled: !!id && id !== 'new',
  });
};