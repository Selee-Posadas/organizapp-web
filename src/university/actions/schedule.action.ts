import { organizApi } from "@/api/organizapi";
import { Schedule } from "../domain/entities/schedule.entity";

export const getSchedulesAction = async (): Promise<Schedule[]> => {

    try {
        const { data } = await organizApi.get<Schedule[]>('/university/schedule');
        return data;
    } catch (error) {
        console.error("Action Error (getSchedules):", error);
        return [];
    }
};

export const createUpdateScheduleAction = async (schedule: Partial<Schedule>): Promise<Schedule> => {
    const { data } = await organizApi.post<Schedule>('/university/schedule', schedule);
    return data;
};

export const deleteScheduleAction = async (id: string): Promise<boolean> => {
    await organizApi.delete(`/university/schedule/${id}`);
    return true;
};