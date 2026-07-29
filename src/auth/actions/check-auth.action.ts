import { organizApi } from "@/api/organizapi";
import type { AuthResponse } from "../interfaces/auth-response.interface";
import { isAxiosError } from "axios";

const getStoredToken = (): string | null => {
  const storage = localStorage.getItem("auth-storage");
  if (!storage) return null;
  try {
    const parsed = JSON.parse(storage) as { state?: { token?: string } };
    return parsed?.state?.token ?? null;
  } catch {
    return null;
  }
};

export const checkAuthAction = async (): Promise<AuthResponse | null> => {
  const token = getStoredToken();
  if (!token) return null;

  try {
    const { data } = await organizApi.get<AuthResponse>("/auth/check-status");
    return data;
  } catch (error) {
    if (isAxiosError(error) && error.response?.status === 401) {
      throw new Error("Unauthorized");
    }
    throw new Error("An error occurred while checking authentication status");
  }
};
