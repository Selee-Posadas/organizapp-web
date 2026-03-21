import { organizApi } from "@/api/organizapi";
import type { AuthResponse } from "../interfaces/auth-response.interface";

export const registerAction = async (
  email: string,
  password: string,
  name: string,
): Promise<AuthResponse> => {
  try {
    const { data } = await organizApi.post<AuthResponse>("/auth/register", {
      email,
      password,
      name,
    });
    return data;

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    throw new Error("Registration failed. Please try again later.");
  }
};
