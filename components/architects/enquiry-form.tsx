"use client";

import { useActionState, useState } from "react";
import type { ChangeEvent } from "react";
import Button from "@/components/shared/button";
import {
  sendArchitectEnquiry,
  initialFormResult,
} from "@/lib/forms/actions";

type FieldName =
  | "name"
  | "firm"
  | "role"
  | "email"
  | "phone"
  | "projectType"
  | "budgetRange"
  | "message";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PROJECT_TYPES = [
  { value: "residential", label: "Residential" },
  { value: "hospitality", label: "Hospitality" },
  { value: "retail", label: "Retail" },
  { value: "office", label: "Office" },
  { value: "other", label: "Other" },
] as const;

const BUDGET_RANGES = [
  { value: "under-5L", label: "Under ₹5L" },
  { value: "5-15L", label: "₹5L – ₹15L" },
  { value: "15-50L", label: "₹15L – ₹50L" },
  { value: "50L-plus", label: "₹50L+" },
  { value: "discuss", label: "Prefer to discuss" },
] as const;

const VALID_PROJECT: Set<string> = new Set(PROJECT_TYPES.map((p) => p.value));
const VALID_BUDGET: Set<string> = new Set(BUDGET_RANGES.map((b) => b.value));

function validate(values: Record<FieldName, string>): Record<FieldName, string> {
  const errors: Record<FieldName, string> = {
    name: "",
    firm: "",
    role: "",
    email: "",
    phone: "",
    projectType: "",
    budgetRange: "",
    message: "",
  };

  if (values.name.length < 2 || values.name.length > 80) {
    errors.name = "Please enter your name.";
  }
  if (values.firm.length < 2 || values.firm.length > 120) {
    errors.firm = "Please enter your firm.";
  }
  if (values.role.length < 2 || values.role.length > 80) {
    errors.role = "Please enter your role.";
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
  if (!VALID_PROJECT.has(values.projectType)) {
    errors.projectType = "Please select a project type.";
  }
  if (!VALID_BUDGET.has(values.budgetRange)) {
    errors.budgetRange = "Please select a budget range.";
  }
  if (values.message.length < 10 || values.message.length > 2000) {
    errors.message = "A few more words, please (10+ characters).";
  }
  return errors;
}

export default function EnquiryForm() {
  const [state, action, pending] = useActionState(
    sendArchitectEnquiry,
    initialFormResult,
  );

  const [values, setValues] = useState<Record<FieldName, string>>({
    name: "",
    firm: "",
    role: "",
    email: "",
    phone: "",
    projectType: "",
    budgetRange: "",
    message: "",
  });

  const errors = state.ok || !state.message ? null : validate(values);

  const onChange =
    (key: FieldName) =>
    (
      e: ChangeEvent<
        HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
      >,
    ) => {
      setValues((prev) => ({ ...prev, [key]: e.target.value }));
    };

  if (state.ok) {
    return (
      <div className="border-t border-ivory/20 pt-12 max-w-xl">
        <span className="text-[10px] tracking-[0.32em] uppercase text-clay">
          Received
        </span>
        <h3 className="font-display mt-6 text-[28px] md:text-[36px] leading-[1.15] tracking-[-0.014em]">
          Thank you. We&rsquo;ll be in touch within{" "}
          <span className="italic font-light text-clay">two business days.</span>
        </h3>
        <p className="mt-6 text-ivory/75 text-[14px] md:text-[15px] leading-[1.8]">
          For urgent enquiries, WhatsApp{" "}
          <a
            href="https://wa.me/919819345550"
            className="text-clay underline underline-offset-4 hover:text-ivory transition-colors"
          >
            +91 98193 45550
          </a>
          .
        </p>
      </div>
    );
  }

  return (
    <form
      action={action}
      noValidate
      className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10 md:gap-y-12"
    >
      <DarkField
        label="Your name"
        name="name"
        value={values.name}
        onChange={onChange("name")}
        error={errors?.name}
        required
      />
      <DarkField
        label="Firm or studio"
        name="firm"
        value={values.firm}
        onChange={onChange("firm")}
        error={errors?.firm}
        required
      />
      <DarkField
        label="Your role"
        name="role"
        value={values.role}
        onChange={onChange("role")}
        error={errors?.role}
        required
      />
      <DarkField
        label="Email"
        name="email"
        type="email"
        value={values.email}
        onChange={onChange("email")}
        error={errors?.email}
        required
      />
      <DarkField
        label="Phone (optional)"
        name="phone"
        type="tel"
        value={values.phone}
        onChange={onChange("phone")}
        error={errors?.phone}
      />
      <DarkSelect
        label="Project type"
        name="projectType"
        value={values.projectType}
        onChange={onChange("projectType")}
        error={errors?.projectType}
        options={PROJECT_TYPES}
        required
      />
      <div className="md:col-span-2">
        <DarkSelect
          label="Budget range"
          name="budgetRange"
          value={values.budgetRange}
          onChange={onChange("budgetRange")}
          error={errors?.budgetRange}
          options={BUDGET_RANGES}
          required
        />
      </div>
      <div className="md:col-span-2">
        <label
          htmlFor="message"
          className="text-[10px] tracking-[0.32em] uppercase text-ivory/65 block mb-4"
        >
          Project details
          <span className="ml-2 text-[9px] tracking-[0.18em] text-ivory/40">
            Required
          </span>
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          minLength={10}
          maxLength={2000}
          value={values.message}
          onChange={onChange("message")}
          aria-invalid={errors?.message ? true : undefined}
          aria-describedby={errors?.message ? "message-error" : undefined}
          disabled={pending}
          className="w-full bg-transparent border-b border-ivory/30 focus:border-clay outline-none py-3 text-[15px] resize-none min-h-[128px] disabled:opacity-60 text-ivory placeholder:text-ivory/40 transition-colors"
        />
        {errors?.message ? (
          <p id="message-error" className="mt-3 text-[11px] tracking-[0.14em] uppercase text-clay">
            {errors.message}
          </p>
        ) : null}
      </div>
      <div className="md:col-span-2 pt-8 border-t border-ivory/15">
        <Button variant="primary" type="submit" size="lg" arrow disabled={pending}>
          {pending ? "Sending" : "Send enquiry"}
        </Button>
      </div>
    </form>
  );
}

function DarkField({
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
        className="text-[10px] tracking-[0.32em] uppercase text-ivory/65 block mb-4"
      >
        {label}
        {required ? (
          <span className="ml-2 text-[9px] tracking-[0.18em] text-ivory/40">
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
        className="w-full bg-transparent border-b border-ivory/30 focus:border-clay outline-none py-3 text-[15px] min-h-[48px] text-ivory transition-colors"
      />
      {error ? (
        <p id={`${name}-error`} className="mt-3 text-[11px] tracking-[0.14em] uppercase text-clay">
          {error}
        </p>
      ) : null}
    </div>
  );
}

function DarkSelect({
  label,
  name,
  value,
  onChange,
  options,
  error,
  required,
}: {
  label: string;
  name: FieldName;
  value: string;
  onChange: (e: ChangeEvent<HTMLSelectElement>) => void;
  options: ReadonlyArray<{ value: string; label: string }>;
  error?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="text-[10px] tracking-[0.32em] uppercase text-ivory/65 block mb-4"
      >
        {label}
        {required ? (
          <span className="ml-2 text-[9px] tracking-[0.18em] text-ivory/40">
            Required
          </span>
        ) : null}
      </label>
      <div className="relative">
        <select
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          required={required}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${name}-error` : undefined}
          className="w-full bg-transparent border-b border-ivory/30 focus:border-clay outline-none py-3 pr-8 text-[15px] min-h-[48px] text-ivory appearance-none transition-colors"
        >
          <option value="" disabled className="bg-void text-ivory">
            Select…
          </option>
          {options.map((opt) => (
            <option
              key={opt.value}
              value={opt.value}
              className="bg-void text-ivory"
            >
              {opt.label}
            </option>
          ))}
        </select>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 text-clay text-[14px]"
        >
          ↓
        </span>
      </div>
      {error ? (
        <p id={`${name}-error`} className="mt-3 text-[11px] tracking-[0.14em] uppercase text-clay">
          {error}
        </p>
      ) : null}
    </div>
  );
}
