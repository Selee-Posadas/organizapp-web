import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { checkAuthAction } from "../actions/check-auth.action";
import { loginAction } from "../actions/login.action";
import { registerAction } from "../actions/register.action";
import type { User } from "@/interfaces/user.interface";

export type AuthStatus = "authenticated" | "not-authenticated" | "checking";

export type AuthState = {
  user: User | null;
  token: string | null;
  status: AuthStatus;

  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  checkStatus: () => Promise<boolean>;
  register: (email: string, password: string, name: string) => Promise<boolean>;
};

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user: null,
      token: null,
      status: "checking",

      login: async (email, password) => {
        try {
          const data = await loginAction(email, password);
          set({
            user: data.user,
            token: data.token,
            status: "authenticated",
          });
          return true;
        } catch {
          get().logout();
          return false;
        }
      },

      logout: () => {
        set({
          user: null,
          token: null,
          status: "not-authenticated",
        });
      },

      checkStatus: async () => {
        try {
          const data = await checkAuthAction();
          if (!data) {
            get().logout();
            return false;
          }

          set({
            user: data.user,
            token: data.token,
            status: "authenticated",
          });
          return true;
        } catch {
          get().logout();
          return false;
        }
      },

      register: async (email, password, name) => {
        try {
          await registerAction(email, password, name);
          // After successful registration, perform login to obtain a valid JWT token
          return await get().login(email, password);
        } catch {
          get().logout();
          return false;
        }
      },
    }),
    {
      name: "auth-storage",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);
