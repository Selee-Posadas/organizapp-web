import { useEffect } from "react";
import { RouterProvider } from "react-router";
import { Toaster } from "sonner";
import { appRouter } from "./app.router";
import { useAuthStore } from "./auth/store/auth.store";
import { PomodoroGlobalRunner } from "./pomodoro/components/PomodoroGlobalRunner";

export const OrganizApp = () => {
  const checkStatus = useAuthStore((state) => state.checkStatus);

  useEffect(() => {
    void checkStatus();
  }, [checkStatus]);

  return (
    <div>
      <Toaster />
      <PomodoroGlobalRunner />
      <RouterProvider router={appRouter} />
    </div>
  );
};
