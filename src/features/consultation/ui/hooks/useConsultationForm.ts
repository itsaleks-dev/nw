import { useEffect, useCallback } from "react";
import { useForm } from "react-hook-form";

import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import {
  closeConsultation,
  showConsultationSuccess,
  selectConsultationModal,
} from "@/features/consultation/model";
import { useToast } from "@/features/toast/model";

import { nameRegex, isValidContact } from "@/features/consultation/lib";

export type ConsultationFormValues = {
  name: string;
  contact: string;
  message: string;
};

export function useConsultationForm() {
  const dispatch = useAppDispatch();
  const toast = useToast();
  const modal = useAppSelector(selectConsultationModal);

  const form = useForm<ConsultationFormValues>({
    mode: "onChange",
    defaultValues: {
      name: "",
      contact: "",
      message: "",
    },
  });

  const close = useCallback(() => {
    dispatch(closeConsultation());
  }, [dispatch]);

  // ESC handler
  useEffect(() => {
    if (modal === "closed") return;

    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };

    document.addEventListener("keydown", onEsc);
    return () => document.removeEventListener("keydown", onEsc);
  }, [modal, close]);

  const onSubmit = useCallback(
    async (data: ConsultationFormValues) => {
      console.log("CONSULTATION DATA:", data);

      await new Promise((r) => setTimeout(r, 1000));

      toast.success("Запит надіслано 💛");
      dispatch(showConsultationSuccess());
      form.reset();
    },
    [dispatch, toast, form]
  );

  return {
    modal,
    close,
    onSubmit,
    form,

    validation: {
      name: {
        required: "Вкажіть імʼя",
        validate: (v: string) =>
          nameRegex.test(v.trim()) || "Імʼя не може містити цифри або спецсимволи",
      },
      contact: {
        required: "Вкажіть email або телефон",
        validate: (v: string) => isValidContact(v) || "Введіть коректний email або телефон",
      },
      message: {
        required: "Опишіть проблему",
        minLength: {
          value: 10,
          message: "Мінімум 10 символів",
        },
      },
    },
  };
}
