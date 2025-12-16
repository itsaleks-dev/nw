import { Navigate, Outlet } from "react-router-dom";

import { useAppSelector } from "@/app/store/hooks";
import { ROUTES } from "@/app/config/routes";

import { selectUserRole, selectSessionLoaded } from "@/features/auth/model/auth.selectors";

import { USER_ROLES } from "@/entities/user";

export function AdminRoute() {
  const role = useAppSelector(selectUserRole);
  const sessionLoaded = useAppSelector(selectSessionLoaded);

  if (!sessionLoaded) {
    return null;
  }

  if (role !== USER_ROLES.ADMIN) {
    return <Navigate to={ROUTES.HOME} replace />;
  }

  return <Outlet />;
}
