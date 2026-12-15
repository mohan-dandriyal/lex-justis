"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, CircleCheck } from "lucide-react";
import { useState, type FormEvent } from "react";
import { common } from "@/data/content";
import { initialValues, validateField, validateFields, type FormErrors, type FormValues } from "@/lib/validation";
import type { FormData } from "@/types/section";
import FormFieldInput from "./FormFieldInput";

interface EnquiryFormProps {
  data: FormData;
  dark?: boolean;
  showHeading?: boolean;
  compact?: boolean;
  className?: string;
}

/**
 * JSON-driven enquiry form with client-side validation.
 * This is a static template: on success it shows a confirmation and sends nothing.
 */
export default function EnquiryForm({ data, dark = false, showHeading = true, compact = false, className = "" }: EnquiryFormProps) {
  const messages = common.UI.validation;
  const [values, setValues] = useState<FormValues>(() => initialValues(data.fields));
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [sent, setSent] = useState(false);

  const handleChange = (name: string, value: string | boolean) => {
    setValues((v) => ({ ...v, [name]: value }));
    if (touched[name]) {
      const field = data.fields.find((f) => f.name === name);
      if (field) setErrors((e) => ({ ...e, [name]: validateField(field, value, messages) }));
    }
  };

  const handleBlur = (name: string) => {
    setTouched((t) => ({ ...t, [name]: true }));
    const field = data.fields.find((f) => f.name === name);
    if (field) setErrors((e) => ({ ...e, [name]: validateField(field, values[name], messages) }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateFields(data.fields, values, messages);
    setErrors(result);
    setTouched(Object.fromEntries(data.fields.map((f) => [f.name, true])));
    if (Object.keys(result).length > 0) {
      const first = event.currentTarget.querySelector<HTMLElement>("[aria-invalid='true']");
      first?.focus();
      return;
    }
    setSent(true);
  };

  const reset = () => {
    setValues(initialValues(data.fields));
    setErrors({});
    setTouched({});
    setSent(false);
  };

  return (
    <div className={className}>
      {showHeading && data.title && (
        <div className="mb-8">
          <h3 className={`text-3xl sm:text-4xl ${dark ? "text-white" : "text-wine"}`}>{data.title}</h3>
          {data.description && <p className={`mt-3 text-sm ${dark ? "text-white/60" : "text-muted"}`}>{data.description}</p>}
        </div>
      )}
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div key="done" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} role="status" className={`flex flex-col items-start gap-4 border p-8 ${dark ? "border-white/15" : "border-wine/10 bg-white"}`}>
            <CircleCheck className="h-10 w-10 text-gold" strokeWidth={1.5} />
            <p className={`font-serif text-3xl ${dark ? "text-white" : "text-wine"}`}>{data.successTitle}</p>
            <p className={`text-sm leading-relaxed ${dark ? "text-white/60" : "text-muted"}`}>{data.successText}</p>
            <button type="button" onClick={reset} className="text-sm font-semibold text-gold underline-offset-4 hover:underline">
              ← Send another
            </button>
          </motion.div>
        ) : (
          <motion.form key="form" noValidate onSubmit={handleSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className={`grid gap-5 ${compact ? "" : "sm:grid-cols-2"}`}>
            {data.fields.map((field) => (
              <FormFieldInput
                key={field.name}
                field={compact ? { ...field, width: "full" } : field}
                formId={data.id}
                value={values[field.name]}
                error={touched[field.name] ? errors[field.name] : undefined}
                dark={dark}
                onChange={handleChange}
                onBlur={handleBlur}
              />
            ))}
            <div className="flex flex-col gap-4 sm:col-span-2">
              <button type="submit" className="group inline-flex w-full items-center justify-center gap-3 bg-gold px-7 py-4 text-sm font-semibold tracking-wide text-white transition-colors hover:bg-gold-dark sm:w-auto sm:self-start">
                {data.submitLabel}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>
              {data.privacyNote && <p className={`text-xs leading-relaxed ${dark ? "text-white/50" : "text-muted"}`}>{data.privacyNote}</p>}
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
