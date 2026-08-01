import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import { getResourcesAction } from "../actions/get-resources.action";
import type { ResourceType } from "../domain/entities/resource.entity";

interface Options {
  name?: string;
  type?: ResourceType | string;
  enrollmentId?: string;
  careerId?: string;
  page?: number;
  limit?: number;
}

export const useResources = (options: Options = {}) => {
  const [searchParams] = useSearchParams();

  const nameParam = searchParams.get("name") || undefined;
  const typeParam = searchParams.get("type");
  const enrollmentIdParam =
    searchParams.get("enrollmentId") || searchParams.get("subject") || undefined;
  const careerIdParam = searchParams.get("careerId") || undefined;
  const pageParam = Number(searchParams.get("page") || 1);
  const limitParam = Number(searchParams.get("limit") || 10);

  const name = options.name ?? nameParam;
  const type =
    options.type ??
    (typeParam &&
    typeParam !== "ALL" &&
    typeParam !== "all" &&
    typeParam !== "Todo" &&
    typeParam !== "TODOS"
      ? typeParam
      : undefined);
  const enrollmentId =
    options.enrollmentId ??
    (enrollmentIdParam &&
    enrollmentIdParam !== "all" &&
    enrollmentIdParam !== "ALL"
      ? enrollmentIdParam
      : undefined);
  const careerId =
    options.careerId ??
    (careerIdParam && careerIdParam !== "all" && careerIdParam !== "ALL"
      ? careerIdParam
      : undefined);
  const page = options.page ?? pageParam;
  const limit = options.limit ?? limitParam;

  const resourceQuery = useQuery({
    queryKey: ["resources", { name, type, enrollmentId, careerId, page, limit }],
    queryFn: () =>
      getResourcesAction({
        name,
        type,
        enrollmentId,
        careerId,
        page,
        limit,
      }),
    staleTime: 1000 * 60 * 5,
  });

  const resources = resourceQuery.data?.resources ?? [];
  const meta = resourceQuery.data?.meta ?? {
    totalItems: 0,
    totalPages: 1,
    currentPage: page,
    limit: limit,
  };

  return {
    resourceQuery,
    data: resources,
    resources,
    meta,
    isLoading: resourceQuery.isLoading,
    isError: resourceQuery.isError,
  };
};

