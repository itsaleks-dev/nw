import { useCallback } from "react";
import { useAppDispatch, useAppSelector } from "@/app/store/hooks";

import { register } from "@/features/auth";
import { selectAuthState } from "@/features/auth/model/auth.selectors";
import { useRedirectAfterLogin } from "@/features/auth/ui/hooks/useRedirectAfterLogin";

import type { RegisterDTO } from "@/features/auth/application/dto/register.dto";

type FormValues = RegisterDTO & {
  password2: string;
};

export function useRegisterForm() {
  const dispatch = useAppDispatch();
  const { status, error } = useAppSelector(selectAuthState);
  const { redirect } = useRedirectAfterLogin();

  const onSubmit = useCallback(
    async (values: FormValues, helpers: { setSubmitting: (v: boolean) => void }) => {
      try {
        await dispatch(
          register({
            name: values.name,
            phone: values.phone,
            email: values.email,
            password: values.password,
          })
        ).unwrap();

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
      name: "",
      phone: "",
      email: "",
      password: "",
      password2: "",
    },
  };
}
