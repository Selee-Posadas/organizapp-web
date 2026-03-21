import { organizApi } from "@/api/organizapi";
import type { AuthResponse } from "../interfaces/auth-response.interface";
import { isAxiosError } from "axios";

export const checkAuthAction = async (): Promise<AuthResponse | null> => {
  const token = localStorage.getItem("token");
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
