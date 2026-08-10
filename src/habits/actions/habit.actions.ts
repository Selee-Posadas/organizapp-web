import { organizApi } from "@/api/organizapi";
import { HabitAdapter } from "../infrastructure/adapters/habit.adapter";
import type { HabitResponse } from "../infrastructure/interfaces/habit-response.interface";
import type { Habit } from "../domain/entities/habit.entity";
import { toast } from "sonner";

export const getHabitsAction = async (): Promise<Habit[]> => {
  try {
    const { data } = await organizApi.get<HabitResponse[]>("/habits");
    return data.map(HabitAdapter.toDomain);
  } catch (error) {
    console.error("Error al cargar hábitos:", error);
    toast.error("No se pudieron cargar los hábitos");
    return [];
  }
};

export const toggleHabitAction = async (id: string, dateStr?: string): Promise<Habit> => {
  try {
    const url = dateStr ? `/habits/${id}/toggle?date=${dateStr}` : `/habits/${id}/toggle`;
    const { data } = await organizApi.patch<HabitResponse>(url);
    return HabitAdapter.toDomain(data);
  } catch (error) {
    console.error("Error al actualizar hábito:", error);
    toast.error("No se pudo registrar el hábito");
    throw error;
  }
};

export const createHabitAction = async (habitData: Partial<Habit>): Promise<Habit> => {
  try {
    const { data } = await organizApi.post<HabitResponse>("/habits", habitData);
    toast.success("Hábito creado con éxito");
    return HabitAdapter.toDomain(data);
  } catch (error) {
    console.error("Error al crear hábito:", error);
    toast.error("Error al crear el hábito");
    throw error;
  }
};

export const updateHabitAction = async (id: string, habitData: Partial<Habit>): Promise<Habit> => {
  try {
    const { data } = await organizApi.patch<HabitResponse>(`/habits/${id}`, habitData);
    toast.success("Hábito actualizado");
    return HabitAdapter.toDomain(data);
  } catch (error) {
    console.error("Error al actualizar hábito:", error);
    toast.error("No se pudo actualizar el hábito");
    throw error;
  }
};

export const deleteHabitAction = async (id: string): Promise<boolean> => {
  try {
    await organizApi.delete(`/habits/${id}`);
    toast.success("Hábito eliminado");
    return true;
  } catch (error) {
    console.error("Error al eliminar hábito:", error);
    toast.error("No se pudo eliminar el hábito");
    throw error;
  }
};