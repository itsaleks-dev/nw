import { FormSchema } from "@/shared/ui/Form";

export const cartForm: FormSchema = {
  title: "Оновлення товару",
  submitLabel: "Оновити",

  fields: [
    {
      name: "quantity",
      label: "Кількість",
      type: "number",
      min: 1,
      max: 99,
      required: true,
      placeholder: "1",
    },
  ],

  initialValues: {
    quantity: 1,
  },
};
