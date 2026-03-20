import type { User } from "@/interfaces/user.interface";

export interface AuthResponse {
  message: string;
  user: User;
  token: string;
}
