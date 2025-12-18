import { FormSchema } from "@/shared/ui/Form";

export const registerForm: FormSchema = {
  title: "Реєстрація",
  submitLabel: "Створити акаунт",

  method: "POST",
  validateBeforeSubmit: true,

  fields: [
    {
      name: "name",
      label: "Ім'я",
      type: "text",
      required: true,
      minLength: 2,
      placeholder: "Ваше ім'я",
    },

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
      placeholder: "Введіть пароль",
    },

    {
      name: "confirmPassword",
      label: "Підтвердіть пароль",
      type: "password",
      required: true,
      minLength: 6,
      placeholder: "Повторіть пароль",
    },
  ],

  initialValues: {
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  },

  validate(values: Record<string, unknown>) {
    const errors: Record<string, string> = {};

    if (
      typeof values.password === "string" &&
      typeof values.confirmPassword === "string" &&
      values.password !== values.confirmPassword
    ) {
      errors.confirmPassword = "Паролі не співпадають";
    }

    return errors;
  },
};
