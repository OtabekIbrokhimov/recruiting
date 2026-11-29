"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import { type FormEvent, useState } from "react";
import { Magnetic } from "./motion/Magnetic";

type FieldErrors = Partial<
  Record<"name" | "email" | "phone" | "company" | "body" | "form", string>
>;

type FormState = {
  name: string;
  email: string;
  phone: string;
  company: string;
  body: string;
};

const initial: FormState = {
  name: "",
  email: "",
  phone: "",
  company: "",
  body: "",
};

function validate(values: FormState): FieldErrors {
  const errors: FieldErrors = {};
  if (values.name.trim().length < 2) errors.name = "Please enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  const digits = values.phone.replace(/\D/g, "");
  if (values.phone.trim() && (digits.length < 10 || digits.length > 15)) {
    errors.phone = "Enter a valid phone number.";
  }
  if (values.body.trim().length < 5) {
    errors.body = "Please write a short message.";
  }
  return errors;
}

export function ContactForm() {
  const reduce = useReducedMotion();
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const next = validate(values);
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSubmitting(true);
    setErrors({});
    try {
      const res = await fetch("/api/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(values),
      });
      const data = (await res.json().catch(() => ({}))) as {
        error?: string;
        errors?: FieldErrors;
      };
      if (!res.ok) {
        setErrors(
          data.errors || { form: data.error || "Could not send message." },
        );
        return;
      }
      setDone(true);
      setValues(initial);
    } catch {
      setErrors({ form: "Network error. Please try again." });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="mt-12 border-t border-border pt-10">
      <h3 className="font-display text-xl font-semibold tracking-tight text-text sm:text-2xl">
        Send a message
      </h3>
      <p className="mt-2 max-w-xl text-sm text-text-muted sm:text-base">
        Fleet managers and partners — tell us what you need. We reply from the
        desk.
      </p>

      <AnimatePresence mode="wait">
        {done ? (
          <motion.p
            key="done"
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-8 border border-accent/40 bg-accent-glow px-5 py-4 text-sm text-text"
          >
            Message sent. We will get back to you shortly.
          </motion.p>
        ) : (
          <motion.form
            key="form"
            onSubmit={onSubmit}
            className="mt-8 grid gap-5 sm:grid-cols-2"
            noValidate
          >
            <Field
              label="Name"
              error={errors.name}
              value={values.name}
              onChange={(v) => setValues((s) => ({ ...s, name: v }))}
              required
            />
            <Field
              label="Email"
              type="email"
              error={errors.email}
              value={values.email}
              onChange={(v) => setValues((s) => ({ ...s, email: v }))}
              required
            />
            <Field
              label="Phone"
              type="tel"
              error={errors.phone}
              value={values.phone}
              onChange={(v) => setValues((s) => ({ ...s, phone: v }))}
            />
            <Field
              label="Company"
              error={errors.company}
              value={values.company}
              onChange={(v) => setValues((s) => ({ ...s, company: v }))}
            />
            <label className="block sm:col-span-2">
              <span className="text-xs tracking-[0.14em] text-text-dim uppercase">
                Message
              </span>
              <textarea
                rows={5}
                value={values.body}
                onChange={(e) =>
                  setValues((s) => ({ ...s, body: e.target.value }))
                }
                className="mt-2 w-full resize-y border border-border bg-transparent px-0 py-3 text-text outline-none focus:border-accent"
                required
              />
              {errors.body ? (
                <span className="mt-1 block text-xs text-red-300">
                  {errors.body}
                </span>
              ) : null}
            </label>
            {errors.form ? (
              <p className="sm:col-span-2 text-sm text-red-300" role="alert">
                {errors.form}
              </p>
            ) : null}
            <div className="sm:col-span-2">
              <Magnetic>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-accent px-6 py-3 font-display text-sm font-semibold tracking-wide text-bg transition hover:bg-accent-hover disabled:opacity-60"
                >
                  {submitting ? "Sending…" : "Send message"}
                </button>
              </Magnetic>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}

function Field({
  label,
  value,
  onChange,
  error,
  type = "text",
  required,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  error?: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <label className="block">
      <span className="text-xs tracking-[0.14em] text-text-dim uppercase">
        {label}
        {required ? "" : " (optional)"}
      </span>
      <input
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        required={required}
        className="mt-2 w-full border-b border-border bg-transparent px-0 py-3 text-text outline-none focus:border-accent"
      />
      {error ? (
        <span className="mt-1 block text-xs text-red-300">{error}</span>
      ) : null}
    </label>
  );
}
