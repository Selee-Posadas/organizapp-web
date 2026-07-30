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