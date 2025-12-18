import { FormSchema } from "@/shared/ui/Form";

export const checkoutForm: FormSchema = {
  title: "Оформлення замовлення",
  submitLabel: "Підтвердити замовлення",

  fields: [
    { name: "firstName", label: "Ім'я", type: "text", required: true },
    { name: "lastName", label: "Прізвище", type: "text", required: true },
    { name: "middleName", label: "По батькові", type: "text" },

    {
      name: "phone",
      label: "Телефон",
      type: "phone",
      required: true,
      placeholder: "+380...",
      pattern: {
        value: /^\+380\d{9}$/,
        message: "Введіть номер у форматі +380XXXXXXXXX",
      },
    },

    {
      name: "deliveryMethod",
      label: "Спосіб доставки",
      type: "select",
      required: true,
      options: [
        { value: "warehouse", label: "Відділення НП" },
        { value: "postomat", label: "Поштомат НП" },
        { value: "courier", label: "Кур'єр НП" },
      ],
    },

    {
      name: "city",
      label: "Місто",
      type: "text",
      required: true,
      placeholder: "Наприклад: Київ",
    },

    {
      name: "warehouse",
      label: "Відділення",
      type: "text",
      placeholder: "№ відділення",
    },
    {
      name: "postomat",
      label: "Поштомат",
      type: "text",
      placeholder: "№ поштомата",
    },
    {
      name: "address",
      label: "Адреса",
      type: "text",
      placeholder: "Адреса для кур'єра",
    },

    {
      name: "comment",
      label: "Коментар до замовлення",
      type: "textarea",
      maxLength: 500,
    },
  ],
};
