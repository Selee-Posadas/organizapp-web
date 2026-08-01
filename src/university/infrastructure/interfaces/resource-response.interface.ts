export interface ResourceResponse {
  id: string;
  name: string;
  url: string | null;
  type: string;
  isRead: boolean;
  subjectName: string;
  enrollmentId: string;
  description?: string | null;
}

export interface PaginatedResourceResponse {
  data: ResourceResponse[];
  meta: {
    totalItems: number;
    totalPages: number;
    currentPage: number;
    limit: number;
  };
}