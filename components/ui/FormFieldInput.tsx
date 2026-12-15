"use client";

import type { FormField } from "@/types/section";

interface Props {
  field: FormField;
  formId: string;
  value: string | boolean;
  error?: string;
  dark?: boolean;
  onChange: (name: string, value: string | boolean) => void;
  onBlur: (name: string) => void;
}

/** Renders a single input, select, textarea or checkbox with accessible error wiring. */
export default function FormFieldInput({ field, formId, value, error, dark, onChange, onBlur }: Props) {
  const id = `${formId}-${field.name}`;
  const errorId = `${id}-error`;
  const common = {
    id,
    name: field.name,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? errorId : undefined,
    onBlur: () => onBlur(field.name),
  } as const;
  const fieldClass = `field ${dark ? "field-dark" : ""}`;
  const labelClass = `mb-2 block text-xs font-semibold tracking-[0.12em] uppercase ${dark ? "text-white/70" : "text-wine/70"}`;

  if (field.type === "checkbox") {
    return (
      <div className={field.width === "half" ? "sm:col-span-1" : "sm:col-span-2"}>
        <label htmlFor={id} className={`flex cursor-pointer items-start gap-3 text-sm leading-relaxed ${dark ? "text-white/75" : "text-muted"}`}>
          <input {...common} type="checkbox" checked={value === true} onChange={(e) => onChange(field.name, e.target.checked)} className="mt-1 h-4 w-4 shrink-0 accent-gold" />
          <span>
            {field.label}
            {field.required && <span className="text-gold"> *</span>}
          </span>
        </label>
        {error && <p id={errorId} className="mt-2 text-xs font-medium text-red-500">{error}</p>}
      </div>
    );
  }

  const text = typeof value === "string" ? value : "";
  return (
    <div className={field.width === "half" ? "sm:col-span-1" : "sm:col-span-2"}>
      <label htmlFor={id} className={labelClass}>
        {field.label}
        {field.required && <span className="text-gold"> *</span>}
      </label>
      {field.type === "textarea" ? (
        <textarea {...common} rows={4} placeholder={field.placeholder} value={text} onChange={(e) => onChange(field.name, e.target.value)} className={`${fieldClass} resize-y`} />
      ) : field.type === "select" ? (
        <select {...common} value={text} onChange={(e) => onChange(field.name, e.target.value)} className={fieldClass}>
          <option value="">Select…</option>
          {field.options?.map((o) => (
            <option key={o} value={o}>
              {o}
            </option>
          ))}
        </select>
      ) : (
        <input {...common} type={field.type} placeholder={field.placeholder} value={text} onChange={(e) => onChange(field.name, e.target.value)} className={fieldClass} />
      )}
      {error && <p id={errorId} className="mt-2 text-xs font-medium text-red-500">{error}</p>}
    </div>
  );
}
