import { useEffect } from "react";
import { RouterProvider } from "react-router";
import { Toaster } from "sonner";
import { appRouter } from "./app.router";
import { useAuthStore } from "./auth/store/auth.store";

export const OrganizApp = () => {
  const checkStatus = useAuthStore((state) => state.checkStatus);

  useEffect(() => {
    void checkStatus();
  }, [checkStatus]);

  return (
    <div>
      <Toaster />
      <RouterProvider router={appRouter} />
    </div>
  );
};
