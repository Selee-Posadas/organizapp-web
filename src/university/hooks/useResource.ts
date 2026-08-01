import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Resource } from "../domain/entities/resource.entity";
import {
  createUpdateResourceAction,
  deleteResourceAction,
  toggleReadResourceAction,
} from "../actions/create-update-delete-resource.action";
import { useResources } from "./useResources";
import { useResourceById } from "./useResourceById";

export const useResource = (_id?: string) => {
  const queryClient = useQueryClient();
  const resourcesData = useResources();

  const resourceMutation = useMutation({
    mutationFn: (resourceLike: Partial<Resource>) =>
      createUpdateResourceAction(resourceLike),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["resources"] });
      queryClient.invalidateQueries({ queryKey: ["resource"] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (resourceId: string) => deleteResourceAction(resourceId),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["resources"] });
      queryClient.invalidateQueries({ queryKey: ["resource"] });
    },
  });

  const toggleReadMutation = useMutation({
    mutationFn: ({ id, isRead }: { id: string; isRead: boolean }) =>
      toggleReadResourceAction(id, isRead),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["resources"] });
      queryClient.invalidateQueries({ queryKey: ["resource"] });
    },
  });

  return {
    ...resourcesData,
    resourceMutation,
    deleteMutation,
    toggleReadMutation,

    saveResource: resourceMutation.mutateAsync,
    deleteResource: deleteMutation.mutateAsync,
    toggleReadResource: toggleReadMutation.mutateAsync,
  };
};

export { useResources, useResourceById };
