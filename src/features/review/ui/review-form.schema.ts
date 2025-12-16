import { FormSchema } from "@/shared/ui/form";

export const reviewForm: FormSchema = {
  title: "Залишити відгук",
  submitLabel: "Надіслати",
  validateBeforeSubmit: true,

  fields: [
    {
      name: "rating",
      label: "Рейтинг",
      type: "radio",
      required: true,
      options: [
        { value: 1, label: "1" },
        { value: 2, label: "2" },
        { value: 3, label: "3" },
        { value: 4, label: "4" },
        { value: 5, label: "5" },
      ],
    },
    {
      name: "text",
      label: "Ваш відгук",
      type: "textarea",
      placeholder: "Розкажіть про ваш досвід",
      minLength: 10,
      maxLength: 2000,
    },
    {
      name: "photos",
      label: "Фото (необов'язково)",
      type: "file",
      multiple: true,
    },
  ],
};
