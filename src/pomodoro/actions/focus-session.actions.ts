import { organizApi } from "@/api/organizapi";

interface FocusSessionPayload {
  durationMinutes: number;
  entityType?: string;
  entityId?: string;
}

export const saveFocusSession = async (payload: FocusSessionPayload) => {
  const response = await organizApi.post('/focus-sessions', payload);
  return response.data;
};
