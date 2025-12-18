import { FormSchema } from "@/shared/ui/Form";

export const advancedSearchForm: FormSchema = {
  title: "Розширений пошук",
  submitLabel: "Знайти",
  showReset: true,

  fields: [
    {
      name: "query",
      label: "Пошук",
      type: "search",
      placeholder: "Назва або код товару...",
      minLength: 2,
    },

    {
      name: "category",
      label: "Категорія",
      type: "select",
      options: [],
    },

    {
      name: "priceMin",
      label: "Ціна від",
      type: "number",
      min: 0,
    },
    {
      name: "priceMax",
      label: "Ціна до",
      type: "number",
      min: 0,
    },

    {
      name: "tags",
      label: "Теги",
      type: "checkbox",
      options: [],
    },
  ],
};
