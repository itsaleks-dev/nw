export type FormFieldType =
  | "text"
  | "email"
  | "password"
  | "textarea"
  | "number"
  | "checkbox"
  | "radio"
  | "select"
  | "search"
  | "phone"
  | "file";

export type FormFieldOption = {
  value: string | number;
  label: string;
};

export type FormField = {
  name: string;
  label?: string;
  type: FormFieldType;
  placeholder?: string;
  required?: boolean;
  minLength?: number;
  maxLength?: number;
  min?: number;
  max?: number;
  options?: ReadonlyArray<FormFieldOption>;
  pattern?: {
    value: RegExp;
    message?: string;
  };
  readonly?: boolean;
  multiple?: boolean;
};

export type FormSchema = {
  title?: string;
  submitLabel: string;
  fields: FormField[];
  initialValues?: Record<string, unknown>;
  showReset?: boolean;
  method?: "POST" | "PUT" | "PATCH";
  validateBeforeSubmit?: boolean;
};
