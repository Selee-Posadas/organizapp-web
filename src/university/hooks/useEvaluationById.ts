import { useQuery } from "@tanstack/react-query";
import { getEvaluationByIdAction } from "../actions/get-evaluation.action";

export const useEvaluationById = (id: string | undefined) => {
  const evaluationQuery = useQuery({
    queryKey: ["evaluation", id],
    queryFn: () => getEvaluationByIdAction(id!),
    enabled: Boolean(id && id !== "new"),
  });

  return {
    evaluationQuery,
    data: evaluationQuery.data ?? null,
    evaluation: evaluationQuery.data ?? null,
    isLoading: evaluationQuery.isLoading,
    isError: evaluationQuery.isError,
  };
};