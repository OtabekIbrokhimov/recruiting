"use client";

import {
  AnimatePresence,
  motion,
  useReducedMotion,
} from "motion/react";
import {
  type FormEvent,
  type HTMLAttributes,
  useEffect,
  useRef,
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

const steps = [
  { id: 0, label: "CDL" },
  { id: 1, label: "Region" },
  { id: 2, label: "Contact" },
] as const;

const ease = [0.22, 1, 0.36, 1] as const;

function validateStep(step: number, values: FormState): FieldErrors {
  const errors: FieldErrors = {};
  if (step === 0) {
    if (values.cdlExperience.trim().length < 2) {
      errors.cdlExperience = "Tell us your CDL type or experience.";
    }
  }
  if (step === 2) {
    if (values.fullName.trim().length < 2) {
      errors.fullName = "Please enter your full name.";
    }
    const digits = values.phone.replace(/\D/g, "");
    if (digits.length < 10 || digits.length > 15) {
      errors.phone = "Enter a valid phone number (at least 10 digits).";
    }
    if (
      values.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
    ) {
      errors.email = "Enter a valid email address.";
    }
  }
  return errors;
}

export function DriverForm() {
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<FormState>(initial);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);
  const stepRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = stepRef.current;
    if (!root) return;
    const focusable = root.querySelector<HTMLElement>(
      "input, button, [href], textarea, select",
    );
    focusable?.focus();
  }, [step, done]);

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
  }

  function goNext() {
    const nextErrors = validateStep(step, values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setShakeKey((k) => k + 1);
      return;
    }
    setStep((s) => Math.min(s + 1, 2));
  }

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (step < 2) {
      goNext();
      return;
    }
    const nextErrors = validateStep(2, values);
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
      setStep(0);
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
            initial={reduce ? false : { scale: 0.6, opacity: 0, rotate: -12 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 320, damping: 18, delay: 0.05 }}
            aria-hidden
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 14h10l3-4h3v8H4v-4z"
                stroke="currentColor"
                strokeWidth="1.6"
              />
              <circle cx="8" cy="18" r="1.4" fill="currentColor" />
              <circle cx="17" cy="18" r="1.4" fill="currentColor" />
            </svg>
          </motion.div>
          <p className="font-display text-2xl font-semibold text-text">
            Checked in
          </p>
          <p className="mx-auto mt-3 max-w-md text-text-muted">
            Application received. A recruiter from Prime Dispatch &amp; Recruiting
            will follow up on the phone you provided.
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
          className="space-y-6"
          noValidate
          initial={false}
          animate={
            reduce || shakeKey === 0 ? { x: 0 } : { x: [0, -6, 6, -4, 4, 0] }
          }
          transition={{ duration: 0.4 }}
        >
          <div className="flex items-center gap-2" aria-label="Application steps">
            {steps.map((s, i) => {
              const active = i === step;
              const complete = i < step;
              return (
                <div key={s.id} className="flex flex-1 items-center gap-2">
                  <div className="flex min-w-0 flex-1 flex-col gap-1.5">
                    <div className="flex items-center gap-2">
                      <motion.span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center font-display text-xs font-bold ${
                          active || complete
                            ? "bg-accent text-bg"
                            : "border border-border text-text-dim"
                        }`}
                        layout
                      >
                        {complete ? "✓" : i + 1}
                      </motion.span>
                      <span
                        className={`truncate text-xs tracking-[0.12em] uppercase ${
                          active ? "text-text" : "text-text-dim"
                        }`}
                      >
                        {s.label}
                      </span>
                    </div>
                    <motion.div
                      className="h-0.5 origin-left bg-accent"
                      initial={false}
                      animate={{ scaleX: complete || active ? 1 : 0.15, opacity: complete || active ? 1 : 0.35 }}
                      transition={{ duration: 0.35, ease }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={reduce ? false : { opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              exit={reduce ? undefined : { opacity: 0, x: -14 }}
              transition={{ duration: 0.32, ease }}
              className="min-h-[9.5rem] space-y-5"
              ref={stepRef}
            >
              {step === 0 ? (
                <Field
                  id="cdlExperience"
                  label="CDL / experience"
                  required
                  value={values.cdlExperience}
                  error={errors.cdlExperience}
                  onChange={(v) => update("cdlExperience", v)}
                  placeholder="e.g. CDL-A, 3 years OTR"
                />
              ) : null}
              {step === 1 ? (
                <Field
                  id="region"
                  label="Preferred region / lanes"
                  value={values.region}
                  error={errors.region}
                  onChange={(v) => update("region", v)}
                  placeholder="e.g. Midwest, dedicated local"
                  hint="Optional — skip if open"
                />
              ) : null}
              {step === 2 ? (
                <>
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
                </>
              ) : null}
            </motion.div>
          </AnimatePresence>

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

          <p className="text-xs leading-relaxed text-text-dim">
            By submitting, you agree we may contact you about driving
            opportunities. See{" "}
            <a href="/privacy" className="text-accent hover:text-accent-hover">
              Privacy
            </a>
            .
          </p>

          <div className="flex min-h-[3.25rem] flex-wrap items-start gap-3">
            {step > 0 ? (
              <Magnetic
                type="button"
                className="btn-ghost"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                strength={0.2}
              >
                Back
              </Magnetic>
            ) : null}
            <Magnetic
              type="submit"
              className="btn-primary"
              disabled={submitting}
              strength={0.24}
            >
              <span className="relative inline-flex items-center gap-2">
                {submitting ? (
                  <motion.span
                    className="inline-block h-3.5 w-3.5 rounded-full border-2 border-bg/30 border-t-bg"
                    animate={{ rotate: 360 }}
                    transition={{
                      repeat: Infinity,
                      duration: 0.7,
                      ease: "linear",
                    }}
                    aria-hidden
                  />
                ) : null}
                {submitting
                  ? "Sending…"
                  : step < 2
                    ? "Continue"
                    : "Submit application"}
              </span>
            </Magnetic>
          </div>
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
      animate={error && !reduce ? { x: [0, -4, 4, -2, 2, 0] } : { x: 0 }}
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
