import { useEffect } from "react";
import { Outlet } from "react-router-dom";

import { useAppDispatch, useAppSelector } from "@/app/store/hooks";

import { openLogin } from "@/features/auth/model/authUI.slice";
import { selectIsAuthenticated, selectSessionLoaded } from "@/features/auth/model/auth.selectors";

export function PrivateRoute() {
  const dispatch = useAppDispatch();

  const isAuthenticated = useAppSelector(selectIsAuthenticated);
  const sessionLoaded = useAppSelector(selectSessionLoaded);

  useEffect(() => {
    if (sessionLoaded && !isAuthenticated) {
      dispatch(openLogin());
    }
  }, [dispatch, sessionLoaded, isAuthenticated]);

  if (!sessionLoaded) {
    return null;
  }

  if (!isAuthenticated) {
    return null;
  }

  return <Outlet />;
}
