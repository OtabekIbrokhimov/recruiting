"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import {
  type FormEvent,
  type HTMLAttributes,
  useState,
} from "react";
import { Magnetic } from "./motion/Magnetic";

type FieldErrors = Partial<
  Record<"fullName" | "phone" | "email" | "cdlExperience" | "region" | "form", string>
>;

type FormState = {
  fullName: string;
  phone: string;
  email: string;
  cdlExperience: string;
  region: string;
};

const initial: FormState = {
  fullName: "",
  phone: "",
  email: "",
  cdlExperience: "",
  region: "",
};

const ease = [0.22, 1, 0.36, 1] as const;

function validate(values: FormState): FieldErrors {
  const errors: FieldErrors = {};
  if (values.fullName.trim().length < 2) {
    errors.fullName = "Please enter your full name.";
  }
  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 10 || digits.length > 15) {
    errors.phone = "Enter a valid phone number (at least 10 digits).";
  }
  if (values.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  if (values.cdlExperience.trim().length < 2) {
    errors.cdlExperience = "Tell us your CDL type or experience.";
  }
  return errors;
}

export function DriverForm() {
  const reduce = useReducedMotion();
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setShakeKey((k) => k + 1);
      return;
    }

    setSubmitting(true);
    setErrors({});
    try {
      const res = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: values.fullName.trim(),
          phone: values.phone.trim(),
          email: values.email.trim() || undefined,
          cdlExperience: values.cdlExperience.trim(),
          region: values.region.trim() || undefined,
        }),
      });
      const data = (await res.json()) as {
        error?: string;
        errors?: FieldErrors;
      };
      if (!res.ok) {
        setErrors(data.errors ?? { form: data.error ?? "Something went wrong." });
        setShakeKey((k) => k + 1);
        return;
      }
      setDone(true);
      setValues(initial);
    } catch {
      setErrors({ form: "Network error. Please try again." });
      setShakeKey((k) => k + 1);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <AnimatePresence mode="wait">
      {done ? (
        <motion.div
          key="success"
          className="border border-accent/40 bg-accent/10 px-6 py-10 text-center sm:px-8"
          role="status"
          initial={reduce ? false : { opacity: 0, scale: 0.96, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={reduce ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.45, ease }}
        >
          <motion.div
            className="mx-auto mb-5 flex h-12 w-12 items-center justify-center border border-accent/50 text-accent"
            initial={reduce ? false : { scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 320, damping: 18, delay: 0.05 }}
            aria-hidden
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M5 12.5l4.5 4.5L19 7.5"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </motion.div>
          <p className="font-display text-2xl font-semibold text-text">
            Application received
          </p>
          <p className="mx-auto mt-3 max-w-md text-text-muted">
            Thank you. A recruiter from Prime Dispatch &amp; Recruiting will follow up
            using the phone number you provided.
          </p>
          <Magnetic
            type="button"
            className="btn-ghost mt-8"
            onClick={() => setDone(false)}
            strength={0.22}
          >
            Submit another
          </Magnetic>
        </motion.div>
      ) : (
        <motion.form
          key={`form-${shakeKey}`}
          onSubmit={onSubmit}
          className="space-y-5"
          noValidate
          initial={false}
          animate={
            reduce || shakeKey === 0
              ? { x: 0 }
              : { x: [0, -6, 6, -4, 4, 0] }
          }
          transition={{ duration: 0.4 }}
        >
          <div className="grid gap-5 sm:grid-cols-2">
            <Field
              id="fullName"
              label="Full name"
              required
              value={values.fullName}
              error={errors.fullName}
              onChange={(v) => update("fullName", v)}
              autoComplete="name"
            />
            <Field
              id="phone"
              label="Phone"
              required
              value={values.phone}
              error={errors.phone}
              onChange={(v) => update("phone", v)}
              autoComplete="tel"
              inputMode="tel"
            />
          </div>

          <Field
            id="email"
            label="Email"
            value={values.email}
            error={errors.email}
            onChange={(v) => update("email", v)}
            autoComplete="email"
            inputMode="email"
            hint="Optional"
          />

          <Field
            id="cdlExperience"
            label="CDL / experience"
            required
            value={values.cdlExperience}
            error={errors.cdlExperience}
            onChange={(v) => update("cdlExperience", v)}
            placeholder="e.g. CDL-A, 3 years OTR"
          />

          <Field
            id="region"
            label="Preferred region / lanes"
            value={values.region}
            error={errors.region}
            onChange={(v) => update("region", v)}
            placeholder="e.g. Midwest, dedicated local"
            hint="Optional"
          />

          <AnimatePresence>
            {errors.form ? (
              <motion.p
                className="text-sm text-[#e07a6a]"
                role="alert"
                initial={reduce ? false : { opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
              >
                {errors.form}
              </motion.p>
            ) : null}
          </AnimatePresence>

          <Magnetic
            type="submit"
            className="btn-primary w-full sm:w-auto"
            disabled={submitting}
            strength={0.24}
          >
            <span className="relative inline-flex items-center gap-2">
              {submitting ? (
                <motion.span
                  className="inline-block h-3.5 w-3.5 rounded-full border-2 border-bg/30 border-t-bg"
                  animate={{ rotate: 360 }}
                  transition={{ repeat: Infinity, duration: 0.7, ease: "linear" }}
                  aria-hidden
                />
              ) : null}
              {submitting ? "Sending…" : "Submit application"}
            </span>
          </Magnetic>
        </motion.form>
      )}
    </AnimatePresence>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  required,
  hint,
  placeholder,
  autoComplete,
  inputMode,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  required?: boolean;
  hint?: string;
  placeholder?: string;
  autoComplete?: string;
  inputMode?: HTMLAttributes<HTMLInputElement>["inputMode"];
}) {
  const reduce = useReducedMotion();
  const [focused, setFocused] = useState(false);

  return (
    <motion.div
      animate={
        error && !reduce
          ? { x: [0, -4, 4, -2, 2, 0] }
          : { x: 0 }
      }
      transition={{ duration: 0.35 }}
    >
      <div className="mb-2 flex items-baseline justify-between gap-3">
        <label htmlFor={id} className="text-sm font-medium text-text">
          {label}
          {required ? <span className="text-accent"> *</span> : null}
        </label>
        {hint ? <span className="text-xs text-text-dim">{hint}</span> : null}
      </div>
      <div className="relative">
        <input
          id={id}
          name={id}
          className="field"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onFocus={() => setFocused(true)}
          onBlur={() => setFocused(false)}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${id}-error` : undefined}
          required={required}
          placeholder={placeholder}
          autoComplete={autoComplete}
          inputMode={inputMode}
        />
        <motion.span
          className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-accent"
          initial={false}
          animate={{
            scaleX: focused && !error ? 1 : 0,
            opacity: focused && !error ? 1 : 0,
          }}
          transition={{ duration: 0.28, ease }}
          aria-hidden
        />
      </div>
      <AnimatePresence>
        {error ? (
          <motion.p
            id={`${id}-error`}
            className="mt-1.5 text-sm text-[#e07a6a]"
            role="alert"
            initial={reduce ? false : { opacity: 0, y: -4, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -2, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            {error}
          </motion.p>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}
