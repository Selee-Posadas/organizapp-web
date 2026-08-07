import { organizApi } from "@/api/organizapi";
import { ScheduleAdapter } from "../infrastructure/adapters/schedule.adapter";
import type { ScheduleDetailsResponse } from "../infrastructure/interfaces/schedule-details-response.interface";
import { toast } from "sonner";

export const getTodaySchedulesAction = async () => {
  try {
    const { data } = await organizApi.get<ScheduleDetailsResponse[]>("/university/schedule", {
      params: { isToday: "true" },
    });
    return data.map(ScheduleAdapter.toDomain);
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    toast.error("No se pudo conectar");
    return [];
  }
};


