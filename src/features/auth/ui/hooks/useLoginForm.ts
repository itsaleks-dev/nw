import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "@/app/store/hooks";

import { login } from "@/features/auth";
import { selectAuthState } from "@/features/auth";
import { useRedirectAfterLogin } from "@/features/auth";

import type { LoginDTO } from "@/features/auth/application/dto/login.dto";

export function useLoginForm() {
  const dispatch = useAppDispatch();
  const { status, error } = useAppSelector(selectAuthState);
  const { redirect } = useRedirectAfterLogin();

  const onSubmit = useCallback(
    async (values: LoginDTO, helpers: { setSubmitting: (v: boolean) => void }) => {
      try {
        await dispatch(login(values)).unwrap();
        redirect();
      } finally {
        helpers.setSubmitting(false);
      }
    },
    [dispatch, redirect]
  );

  return {
    status,
    error,
    onSubmit,
    initialValues: {
      email: "",
      password: "",
    },
  };
}
