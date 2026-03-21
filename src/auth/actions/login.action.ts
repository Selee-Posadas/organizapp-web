import { organizApi } from "@/api/organizapi";
import type { AuthResponse } from "../interfaces/auth-response.interface";

export const loginAction = async (
  email: string,
  password: string,
): Promise<AuthResponse> => {
  try {
    const { data } = await organizApi.post<AuthResponse>("/auth/login", {
      email,
      password,
    });
    return data;

    // eslint-disable-next-line @typescript-eslint/no-unused-vars
  } catch (error) {
    throw new Error(
      "Login failed. Please check your credentials and try again.",
    );
  }
};
