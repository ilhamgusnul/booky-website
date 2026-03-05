import { Navigate, Outlet } from "react-router-dom";
import { useAppSelector } from "@/store/hooks";

export function GuestRoute() {
  const { isAuthenticated, user } = useAppSelector((state) => state.auth);

  if (isAuthenticated) {
    return (
      <Navigate
        to={user?.role === "ADMIN" ? "/admin/dashboard" : "/"}
        replace
      />
    );
  }

  return <Outlet />;
}
