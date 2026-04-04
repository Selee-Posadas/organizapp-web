import { useQuery } from "@tanstack/react-query";
import { getEvaluationsAction } from "../actions/evaluations.actions";

export const useEvaluations = () => {
  return useQuery({
    queryKey: ['evaluations', 'details'],
    queryFn: () => getEvaluationsAction(),
    staleTime: 1000 * 60 * 30,
  });
};