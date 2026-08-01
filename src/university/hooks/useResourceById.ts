import { useQuery } from "@tanstack/react-query";
import { getResourceByIdAction } from "../actions/get-resource.action";

export const useResourceById = (id: string | undefined) => {
  const resourceQuery = useQuery({
    queryKey: ["resource", id],
    queryFn: () => getResourceByIdAction(id!),
    enabled: Boolean(id && id !== "new"),
  });

  return {
    resourceQuery,
    data: resourceQuery.data ?? null,
    resource: resourceQuery.data ?? null,
    isLoading: resourceQuery.isLoading,
    isError: resourceQuery.isError,
  };
};