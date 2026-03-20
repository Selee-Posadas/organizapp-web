import { organizApi } from "@/api/organizapi";
import type { AuthResponse } from "../interfaces/auth-response.interface";



export const registerAction = async (
  email: string,
  password: string,
  name: string,
): Promise<AuthResponse> => {
  const { data } = await organizApi.post<AuthResponse>("/auth/register", {
    email,
    password,
    name,
  });

  return data;
};
