"use client";

import { useActionState } from "react";
import { subscribeNewsletter, initialFormResult } from "@/lib/forms/actions";
import { cn } from "@/lib/utils";

type Props = {
  variant?: "dark" | "light";
  placeholder?: string;
};

export default function NewsletterForm({
  variant = "light",
  placeholder = "Your email",
}: Props) {
  const [state, action, pending] = useActionState(
    subscribeNewsletter,
    initialFormResult,
  );

  const dark = variant === "dark";

  // Success: replace the form with a quiet inline confirmation.
  if (state.ok) {
    return (
      <p
        role="status"
        className={cn(
          "max-w-md text-[13px] leading-[1.65]",
          dark ? "text-ivory/80" : "text-charcoal-soft",
        )}
      >
        Welcome. Look for our first dispatch.
        <span aria-hidden="true" className="block mt-2 h-px w-12 bg-clay" />
      </p>
    );
  }

  return (
    <div className="max-w-md">
      <form
        action={action}
        className={cn(
          "group flex border-b-[1.5px] transition-colors",
          dark
            ? "border-ivory/40 focus-within:border-ivory"
            : "border-charcoal/30 focus-within:border-clay",
        )}
      >
        <input
          type="email"
          name="email"
          required
          maxLength={254}
          placeholder={placeholder}
          aria-label="Email for newsletter"
          aria-invalid={!state.ok && state.message ? true : undefined}
          disabled={pending}
          className={cn(
            "flex-1 bg-transparent outline-none min-h-[44px] py-3 md:py-4 text-[13px] md:text-[14px] disabled:opacity-60",
            dark
              ? "text-ivory placeholder:text-ivory/60"
              : "text-charcoal placeholder:text-charcoal/45",
          )}
        />
        <button
          type="submit"
          disabled={pending}
          className={cn(
            "inline-flex items-center gap-2 uppercase tracking-[0.22em] text-[10px] min-h-[44px] py-3 md:py-4 px-3 transition-colors disabled:opacity-60",
            dark
              ? "text-ivory hover:text-clay"
              : "text-clay hover:text-earth",
          )}
        >
          <span>{pending ? "Sending" : "Subscribe"}</span>
          <span
            aria-hidden="true"
            className="inline-block transition-transform duration-300 group-hover:translate-x-1"
          >
            →
          </span>
        </button>
      </form>

      {!state.ok && state.message ? (
        <p
          role="alert"
          className="mt-2 text-[11px] text-clay leading-[1.4]"
        >
          {state.message}
        </p>
      ) : null}
    </div>
  );
}
