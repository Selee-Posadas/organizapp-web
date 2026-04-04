import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { createUpdateSubjectAction, getSubjectsByCareerAction } from "../actions/subject.action";
import { toast } from "sonner";

export const useSubjectsByCareer = (careerId: string) => {
  return useQuery({
    queryKey: ['subjects', { careerId }],
    queryFn: () => getSubjectsByCareerAction(careerId),
    enabled: !!careerId,
    staleTime: 1000 * 60 * 5,
  });
};

export const useSubjectMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createUpdateSubjectAction,
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ['subjects', { careerId: data.careerId }] });
      toast.success(`Materia "${data.name}" guardada`);
    },
    onError: (error) => {
      toast.error(error.message || "Error al cargar materia");
    }
  });
};