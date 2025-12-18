import { FormSchema } from "@/shared/ui/Form";

export const contactForm: FormSchema = {
  title: "Зв'яжіться з нами",
  submitLabel: "Надіслати",

  fields: [
    {
      name: "name",
      label: "Ваше ім'я",
      type: "text",
      required: true,
      minLength: 2,
      maxLength: 50,
      placeholder: "Введіть ім'я",
    },

    {
      name: "email",
      label: "Email",
      type: "email",
      required: true,
      placeholder: "example@gmail.com",
      pattern: {
        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        message: "Невірний формат email",
      },
    },

    {
      name: "message",
      label: "Повідомлення",
      type: "textarea",
      required: true,
      minLength: 10,
      maxLength: 1000,
      placeholder: "Ваше повідомлення...",
    },
  ],

  initialValues: {
    name: "",
    email: "",
    message: "",
  },
};
