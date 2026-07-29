import { Navigate, Outlet } from "react-router";
import { useAuthStore } from "@/auth/store/auth.store";
import { FullPageLoader } from "@/components/custom/FullPageLoader";

export const GuestGuard = () => {
  const status = useAuthStore((state) => state.status);

  if (status === "checking") {
    return <FullPageLoader />;
  }

  if (status === "authenticated") {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};
