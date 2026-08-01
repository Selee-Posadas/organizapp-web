import { useQuery } from "@tanstack/react-query";
import { useSearchParams } from "react-router";
import type { EvaluationType } from "../domain/entities/academic-evaluation.entity";
import { getEvaluationsAction } from "../actions/get-evaluations.action";

interface Options {
  careerId?: string;
  enrollmentId?: string;
  type?: EvaluationType | string;
  status?: string;
  date?: string;
}

export const useEvaluations = (options: Options = {}) => {
  const [searchParams] = useSearchParams();

  const typeParam = searchParams.get("type");
  const statusParam = searchParams.get("status");
  const enrollmentIdParam =
    searchParams.get("enrollmentId") || searchParams.get("subject") || undefined;
  const careerIdParam = searchParams.get("careerId") || undefined;
  const dateParam = searchParams.get("date") || undefined;

  const type =
    options.type ??
    (typeParam &&
    typeParam !== "ALL" &&
    typeParam !== "all" &&
    typeParam !== "Todo" &&
    typeParam !== "TODOS"
      ? typeParam
      : undefined);
  const status =
    options.status ??
    (statusParam &&
    statusParam !== "ALL" &&
    statusParam !== "all" &&
    statusParam !== "Todo" &&
    statusParam !== "TODOS"
      ? statusParam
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
  const date = options.date ?? dateParam;

  const evaluationQuery = useQuery({
    queryKey: ["evaluations", { careerId, enrollmentId, type, status, date }],
    queryFn: () =>
      getEvaluationsAction({
        careerId,
        enrollmentId,
        type,
        status,
        date,
      }),
    staleTime: 1000 * 60 * 5,
  });

  const evaluations = evaluationQuery.data?.evaluations ?? [];
  const meta = evaluationQuery.data?.meta ?? {
    totalItems: evaluations.length,
    totalPages: 1,
    currentPage: 1,
    limit: 10,
  };

  return {
    evaluationQuery,
    data: evaluations,
    evaluations,
    meta,
    isLoading: evaluationQuery.isLoading,
    isError: evaluationQuery.isError,
  };
};