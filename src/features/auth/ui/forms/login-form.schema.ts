import { FormSchema } from "@/shared/ui/form";

export const loginForm: FormSchema = {
  title: "Вхід",
  submitLabel: "Увійти",

  method: "POST",
  validateBeforeSubmit: true,

  fields: [
    {
      name: "email",
      label: "Email",
      type: "email",
      required: true,
      placeholder: "name@example.com",
      pattern: {
        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: "Невірний формат email",
      },
    },

    {
      name: "password",
      label: "Пароль",
      type: "password",
      required: true,
      minLength: 6,
    },
  ],

  initialValues: {
    email: "",
    password: "",
  },
};
