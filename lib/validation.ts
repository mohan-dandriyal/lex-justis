import type { FormField, ValidationMessages } from "@/types/section";

export type FormValues = Record<string, string | boolean>;
export type FormErrors = Record<string, string>;

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/** Validates one field against the rules declared for it in template.json. */
export function validateField(field: FormField, value: string | boolean | undefined, messages: ValidationMessages): string {
  if (field.type === "checkbox") {
    return field.required && value !== true ? messages.checkbox : "";
  }
  const text = typeof value === "string" ? value.trim() : "";
  if (!text) return field.required ? messages.required : "";
  if (field.type === "email" && !EMAIL.test(text)) return messages.email;
  if (field.minLength && text.length < field.minLength) return messages.minLength.replace("{min}", String(field.minLength));
  if (field.pattern && !new RegExp(field.pattern).test(text)) return field.patternMessage ?? messages.pattern;
  return "";
}

export function validateFields(fields: FormField[], values: FormValues, messages: ValidationMessages): FormErrors {
  const errors: FormErrors = {};
  for (const field of fields) {
    const error = validateField(field, values[field.name], messages);
    if (error) errors[field.name] = error;
  }
  return errors;
}

export function initialValues(fields: FormField[]): FormValues {
  return Object.fromEntries(fields.map((f) => [f.name, f.type === "checkbox" ? false : ""]));
}
