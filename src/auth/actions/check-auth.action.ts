import { organizApi } from "@/api/organizapi";
import type { AuthResponse } from "../interfaces/auth-response.interface";



export const checkAction = async (): Promise<AuthResponse> => {
  const { data } = await organizApi.get<AuthResponse>("/auth/check-status");
  return data;
};
