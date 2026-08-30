import { useAuthStore } from "@/auth/store/auth.store";
import axios from "axios";

export const organizApi = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export const apiClient = organizApi;


organizApi.interceptors.request.use(
  async (config) => {

    //lee el token del localStorage
    // const storage = localStorage.getItem("auth-storage");
    // const token = storage ? JSON.parse(storage).state.token : null;

    //Tomo el token del estado de zustand (usando getState() porque no hay contexto de react)
    const token = useAuthStore.getState().token;

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  },
);

organizApi.interceptors.response.use(
  (response) => response,
  async (error) => {
    const { response } = error;

    if (response) {
      if (response.status === 401) {
        useAuthStore.getState().logout();
        return Promise.reject(new Error("Unauthorized: Please log in again"));
      }

      if (response.status === 400) {
        const rawMessage = response.data.message;
        
        const message = Array.isArray(rawMessage) ? rawMessage[0] : (rawMessage || "Datos inválidos");
        return Promise.reject(new Error(message));
      }
    } else {
      return Promise.reject(new Error("Network error: Could not connect to the server"));
    }

    return Promise.reject(error);
  },
);
