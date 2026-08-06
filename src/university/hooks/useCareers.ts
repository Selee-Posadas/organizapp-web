import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { organizApi } from "@/api/organizapi";
import { createUpdateCareerAction, deleteCareerAction } from "../actions/career.action";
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

export const useCareerDeleteMutation = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (careerId: string) => deleteCareerAction(careerId),
    onSuccess: (success) => {
      if (success) {
        queryClient.invalidateQueries({ queryKey: ['careers'] });
        toast.success("Carrera eliminada correctamente");
      } else {
        toast.error("No se pudo eliminar la carrera");
      }
    },
    onError: () => {
      toast.error("Error al eliminar la carrera");
    }
  });
};