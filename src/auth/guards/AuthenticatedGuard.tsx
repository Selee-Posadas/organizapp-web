import { Navigate, Outlet } from "react-router";
import { useAuthStore } from "@/auth/store/auth.store";
import { FullPageLoader } from "@/components/custom/FullPageLoader";

export const AuthenticatedGuard = () => {
  const status = useAuthStore((state) => state.status);

  if (status === "checking") {
    return <FullPageLoader />;
  }

  if (status === "not-authenticated") {
    return <Navigate to="/auth/login" replace />;
  }

  return <Outlet />;
};
