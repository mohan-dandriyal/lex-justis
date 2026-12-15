"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Check, CircleCheck } from "lucide-react";
import { useState, type FormEvent } from "react";
import { common } from "@/data/content";
import { initialValues, validateField, validateFields, type FormErrors, type FormValues } from "@/lib/validation";
import type { StepFormData } from "@/types/section";
import FormFieldInput from "./FormFieldInput";

/** Multi-step consultation form; each step is validated before moving on. */
export default function StepForm({ data }: { data: StepFormData }) {
  const messages = common.UI.validation;
  const allFields = data.steps.flatMap((s) => s.fields);
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<FormValues>(() => initialValues(allFields));
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [sent, setSent] = useState(false);
  const current = data.steps[step];
  const last = step === data.steps.length - 1;

  const handleChange = (name: string, value: string | boolean) => {
    setValues((v) => ({ ...v, [name]: value }));
    const field = allFields.find((f) => f.name === name);
    if (field && touched[name]) setErrors((e) => ({ ...e, [name]: validateField(field, value, messages) }));
  };

  const handleBlur = (name: string) => {
    setTouched((t) => ({ ...t, [name]: true }));
    const field = allFields.find((f) => f.name === name);
    if (field) setErrors((e) => ({ ...e, [name]: validateField(field, values[name], messages) }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const stepErrors = validateFields(current.fields, values, messages);
    setErrors((e) => ({ ...e, ...stepErrors, ...Object.fromEntries(current.fields.filter((f) => !stepErrors[f.name]).map((f) => [f.name, ""])) }));
    setTouched((t) => ({ ...t, ...Object.fromEntries(current.fields.map((f) => [f.name, true])) }));
    if (Object.keys(stepErrors).length > 0) {
      event.currentTarget.querySelector<HTMLElement>("[aria-invalid='true']")?.focus();
      return;
    }
    if (last) setSent(true);
    else setStep((s) => s + 1);
  };

  if (sent) {
    return (
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} role="status" className="flex flex-col items-start gap-5 bg-white p-10 lg:p-14">
        <CircleCheck className="h-12 w-12 text-gold" strokeWidth={1.25} />
        <p className="font-serif text-4xl text-wine">{data.successTitle}</p>
        <p className="max-w-lg leading-relaxed text-muted">{data.successText}</p>
        <button
          type="button"
          onClick={() => {
            setSent(false);
            setStep(0);
            setValues(initialValues(allFields));
            setTouched({});
            setErrors({});
          }}
          className="text-sm font-semibold text-gold hover:underline"
        >
          ← Start a new request
        </button>
      </motion.div>
    );
  }

  return (
    <div className="bg-white p-6 sm:p-10 lg:p-14">
      <ol className="mb-10 grid grid-cols-3 gap-3" aria-label="Form progress">
        {data.steps.map((s, i) => (
          <li key={s.title} className="flex flex-col gap-3">
            <span className={`h-1 w-full transition-colors duration-500 ${i <= step ? "bg-gold" : "bg-wine/10"}`} />
            <span className={`flex items-center gap-2 text-xs font-semibold tracking-wider uppercase ${i === step ? "text-wine" : "text-muted"}`} aria-current={i === step ? "step" : undefined}>
              <span className={`flex h-6 w-6 items-center justify-center rounded-full text-[0.65rem] ${i < step ? "bg-gold text-white" : i === step ? "bg-wine text-white" : "bg-wine/10"}`}>
                {i < step ? <Check className="h-3 w-3" /> : i + 1}
              </span>
              <span className="hidden sm:inline">{s.title}</span>
            </span>
          </li>
        ))}
      </ol>

      <form noValidate onSubmit={handleSubmit}>
        <AnimatePresence mode="wait">
          <motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.35 }}>
            <h3 className="text-3xl text-wine sm:text-4xl">{current.title}</h3>
            <p className="mt-2 mb-8 text-sm text-muted">{current.description}</p>
            <div className="grid gap-5 sm:grid-cols-2">
              {current.fields.map((field) => (
                <FormFieldInput key={field.name} field={field} formId={data.id} value={values[field.name]} error={touched[field.name] ? errors[field.name] : undefined} onChange={handleChange} onBlur={handleBlur} />
              ))}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-wine/10 pt-8">
          {step > 0 ? (
            <button type="button" onClick={() => setStep((s) => s - 1)} className="inline-flex items-center gap-2 text-sm font-semibold text-wine hover:text-gold">
              <ArrowLeft className="h-4 w-4" /> {data.backLabel}
            </button>
          ) : (
            <span />
          )}
          <button type="submit" className="group inline-flex items-center gap-3 bg-gold px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-gold-dark">
            {last ? data.submitLabel : data.nextLabel}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
        <p className="mt-6 text-xs leading-relaxed text-muted">{data.privacyNote}</p>
      </form>
    </div>
  );
}
