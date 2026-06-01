"use server";

import { promises as fs } from "node:fs";
import path from "node:path";

/* -------------------------------------------------------------------------- */
/*  Types                                                                     */
/* -------------------------------------------------------------------------- */

export type FormResult = { ok: boolean; message: string };

export const initialFormResult: FormResult = { ok: false, message: "" };

const OK_MESSAGE = "We've got it. We'll be in touch soon.";
const ERR_MESSAGE = "Please check the highlighted fields.";

/* -------------------------------------------------------------------------- */
/*  Validation primitives                                                     */
/* -------------------------------------------------------------------------- */

// Standard, deliberately conservative email regex.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const PROJECT_TYPES = new Set([
  "residential",
  "hospitality",
  "retail",
  "office",
  "other",
]);

const BUDGET_RANGES = new Set([
  "under-5L",
  "5-15L",
  "15-50L",
  "50L-plus",
  "discuss",
]);

function readString(formData: FormData, key: string): string {
  const v = formData.get(key);
  return typeof v === "string" ? v.trim() : "";
}

function isValidEmail(value: string): boolean {
  return value.length > 0 && value.length <= 254 && EMAIL_RE.test(value);
}

function isValidName(value: string): boolean {
  return value.length >= 2 && value.length <= 80;
}

function isValidMessage(value: string): boolean {
  return value.length >= 10 && value.length <= 2000;
}

function isValidPhone(value: string): boolean {
  // Empty is allowed (optional). If present, strip + and spaces, then check
  // digit count is between 7 and 15 inclusive.
  if (value.length === 0) return true;
  const digits = value.replace(/[\s+]/g, "");
  return /^\d{7,15}$/.test(digits);
}

function isValidShortText(
  value: string,
  min: number,
  max: number,
  required: boolean,
): boolean {
  if (value.length === 0) return !required;
  return value.length >= min && value.length <= max;
}

/* -------------------------------------------------------------------------- */
/*  Persistence (best-effort, fs/promises append to JSONL).                   */
/* -------------------------------------------------------------------------- */

type SubmissionForm = "newsletter" | "contact" | "architect";

async function persistSubmission(
  form: SubmissionForm,
  payload: Record<string, unknown>,
): Promise<void> {
  const record = {
    ...payload,
    submittedAt: new Date().toISOString(),
  };

  // Always log to console so the dev sees it locally.
  console.log(`[form:${form}]`, record);

  try {
    const dir = path.join(process.cwd(), "data", "submissions");
    await fs.mkdir(dir, { recursive: true });
    const file = path.join(dir, `${form}.jsonl`);
    await fs.appendFile(file, `${JSON.stringify(record)}\n`, "utf8");
  } catch (err) {
    // Swallow fs errors — read-only environments (e.g. some hosts) shouldn't
    // break the user-facing flow. We've already logged the submission above.
    console.warn(
      `[form:${form}] fs persistence skipped:`,
      err instanceof Error ? err.message : err,
    );
  }
}

/* -------------------------------------------------------------------------- */
/*  Server Actions                                                            */
/* -------------------------------------------------------------------------- */

export async function subscribeNewsletter(
  _prev: FormResult,
  formData: FormData,
): Promise<FormResult> {
  const email = readString(formData, "email");

  if (!isValidEmail(email)) {
    return { ok: false, message: ERR_MESSAGE };
  }

  await persistSubmission("newsletter", { email });

  return { ok: true, message: OK_MESSAGE };
}

export async function sendContact(
  _prev: FormResult,
  formData: FormData,
): Promise<FormResult> {
  const name = readString(formData, "name");
  const email = readString(formData, "email");
  const phone = readString(formData, "phone");
  const message = readString(formData, "message");

  if (
    !isValidName(name) ||
    !isValidEmail(email) ||
    !isValidPhone(phone) ||
    !isValidMessage(message)
  ) {
    return { ok: false, message: ERR_MESSAGE };
  }

  await persistSubmission("contact", { name, email, phone, message });

  return { ok: true, message: OK_MESSAGE };
}

export async function sendArchitectEnquiry(
  _prev: FormResult,
  formData: FormData,
): Promise<FormResult> {
  const name = readString(formData, "name");
  const firm = readString(formData, "firm");
  const role = readString(formData, "role");
  const email = readString(formData, "email");
  const phone = readString(formData, "phone");
  const projectType = readString(formData, "projectType");
  const budgetRange = readString(formData, "budgetRange");
  const message = readString(formData, "message");

  const valid =
    isValidName(name) &&
    isValidShortText(firm, 2, 120, true) &&
    isValidShortText(role, 2, 80, true) &&
    isValidEmail(email) &&
    isValidPhone(phone) &&
    PROJECT_TYPES.has(projectType) &&
    BUDGET_RANGES.has(budgetRange) &&
    isValidMessage(message);

  if (!valid) {
    return { ok: false, message: ERR_MESSAGE };
  }

  await persistSubmission("architect", {
    name,
    firm,
    role,
    email,
    phone,
    projectType,
    budgetRange,
    message,
  });

  return { ok: true, message: OK_MESSAGE };
}
