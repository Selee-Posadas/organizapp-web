import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEvaluations } from "./useEvaluations";
import { createUpdateEvaluationAction, deleteEvaluationAction } from "../actions/create-update-delete-evaluation.action";
import type { AcademicEvaluation } from "../domain/entities/academic-evaluation.entity";

export const useEvaluation = () => {
  const queryClient = useQueryClient();
  const evaluationsData = useEvaluations();

  const evaluationMutation = useMutation({
    mutationFn: (evaluationLike: Partial<AcademicEvaluation>) =>
      createUpdateEvaluationAction(evaluationLike),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["evaluations"] });
      queryClient.invalidateQueries({ queryKey: ["evaluation"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (resourceId: string) => deleteEvaluationAction(resourceId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["evaluations"] });
      queryClient.invalidateQueries({ queryKey: ["evaluation"] });
    },
  });

  return {
    ...evaluationsData,
    evaluationMutation,
    deleteMutation,

    saveEvaluation: evaluationMutation.mutateAsync,
    deleteEvaluation: deleteMutation.mutateAsync,
  };
};
