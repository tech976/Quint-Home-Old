"use client";

import { useActionState, useState } from "react";
import type { ChangeEvent } from "react";
import Button from "@/components/shared/button";
import { sendContact, initialFormResult } from "@/lib/forms/actions";

type FieldName = "name" | "email" | "phone" | "message";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(values: Record<FieldName, string>): Record<FieldName, string> {
  const errors: Record<FieldName, string> = {
    name: "",
    email: "",
    phone: "",
    message: "",
  };

  if (values.name.length < 2 || values.name.length > 80) {
    errors.name = "Please enter your name.";
  }
  if (!EMAIL_RE.test(values.email) || values.email.length > 254) {
    errors.email = "Please enter a valid email.";
  }
  if (values.phone.length > 0) {
    const digits = values.phone.replace(/[\s+]/g, "");
    if (!/^\d{7,15}$/.test(digits)) {
      errors.phone = "Please enter a valid phone number.";
    }
  }
  if (values.message.length < 10 || values.message.length > 2000) {
    errors.message = "A few more words, please (10+ characters).";
  }
  return errors;
}

export default function ContactForm() {
  const [state, action, pending] = useActionState(
    sendContact,
    initialFormResult,
  );

  // Preserve user input across server-side failures.
  const [values, setValues] = useState<Record<FieldName, string>>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const errors = state.ok || !state.message ? null : validate(values);

  const onChange =
    (key: FieldName) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setValues((prev) => ({ ...prev, [key]: e.target.value }));
    };

  if (state.ok) {
    return (
      <div className="md:col-span-12 border-t border-line pt-12">
        <p className="text-[10px] tracking-[0.32em] uppercase text-clay">
          Received
        </p>
        <h2 className="font-display mt-6 text-[28px] md:text-[36px] leading-[1.15] tracking-[-0.014em]">
          We received your note.
        </h2>
        <p className="mt-6 text-[14px] md:text-[15px] text-charcoal-soft leading-[1.8] max-w-md">
          We answer every email — usually within a day.
        </p>
      </div>
    );
  }

  return (
    <form
      action={action}
      noValidate
      className="md:col-span-12 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10"
    >
      <Field
        label="Your name"
        name="name"
        value={values.name}
        onChange={onChange("name")}
        error={errors?.name}
        required
      />
      <Field
        label="Email"
        name="email"
        type="email"
        value={values.email}
        onChange={onChange("email")}
        error={errors?.email}
        required
      />
      <div className="md:col-span-2">
        <Field
          label="Phone (optional)"
          name="phone"
          type="tel"
          value={values.phone}
          onChange={onChange("phone")}
          error={errors?.phone}
        />
      </div>
      <div className="md:col-span-2">
        <label
          htmlFor="message"
          className="text-[10px] tracking-[0.32em] uppercase text-charcoal-soft block mb-4"
        >
          Message
          <span className="ml-2 text-[9px] tracking-[0.18em] text-charcoal-soft/70">
            Required
          </span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={6}
          required
          minLength={10}
          maxLength={2000}
          value={values.message}
          onChange={onChange("message")}
          aria-invalid={errors?.message ? true : undefined}
          aria-describedby={errors?.message ? "message-error" : undefined}
          disabled={pending}
          className="w-full bg-transparent border-b border-line focus:border-charcoal outline-none py-3 text-[15px] resize-none min-h-[140px] disabled:opacity-60 transition-colors"
        />
        {errors?.message ? (
          <p id="message-error" className="mt-3 text-[11px] tracking-[0.14em] uppercase text-clay">
            {errors.message}
          </p>
        ) : null}
      </div>
      <div className="md:col-span-2 pt-4">
        <Button variant="primary" type="submit" size="lg" arrow disabled={pending}>
          {pending ? "Sending" : "Send"}
        </Button>
      </div>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  value,
  onChange,
  error,
  required,
}: {
  label: string;
  name: FieldName;
  type?: string;
  value: string;
  onChange: (e: ChangeEvent<HTMLInputElement>) => void;
  error?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="text-[10px] tracking-[0.32em] uppercase text-charcoal-soft block mb-4"
      >
        {label}
        {required ? (
          <span className="ml-2 text-[9px] tracking-[0.18em] text-charcoal-soft/70">
            Required
          </span>
        ) : null}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? `${name}-error` : undefined}
        className="w-full bg-transparent border-b border-line focus:border-charcoal outline-none py-3 text-[15px] min-h-[48px] transition-colors"
      />
      {error ? (
        <p id={`${name}-error`} className="mt-3 text-[11px] tracking-[0.14em] uppercase text-clay">
          {error}
        </p>
      ) : null}
    </div>
  );
}
