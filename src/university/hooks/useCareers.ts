import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { organizApi } from "@/api/organizapi";
import { createUpdateCareerAction } from "../actions/career.action";
import { toast } from "sonner";

export const useCareers = () => {
  return useQuery({
    queryKey: ['careers'],
    queryFn: async () => {
      const { data } = await organizApi.get('/university/career');
      return data;
    },
  });
};

export const useCareerMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: createUpdateCareerAction,
    onSuccess: (data) => {

      queryClient.invalidateQueries({ queryKey: ['careers'] });
      toast.success(`Carrera ${data.name} guardada correctamente`);
    },
    onError: (error) => {
      toast.error(error.message || "Error al guardar la carrera");
    }
  });
};