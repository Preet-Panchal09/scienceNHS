"use client";

import { FormEvent, useEffect, useId, useRef, useState } from "react";
import { ArrowRight, Check, Mail, X } from "lucide-react";

type SignupState = "idle" | "submitting" | "success" | "error";

interface NewsletterSignupProps {
  compact?: boolean;
  onSuccess?: () => void;
}

export function NewsletterSignup({ compact = false, onSuccess }: NewsletterSignupProps) {
  const emailId = useId();
  const [state, setState] = useState<SignupState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("submitting");
    setMessage("");

    const form = event.currentTarget;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 10_000);
    const response = await fetch("/api/newsletter/subscribe", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
      signal: controller.signal,
    })
      .catch(() => null)
      .finally(() => window.clearTimeout(timeout));

    const result = response
      ? ((await response.json().catch(() => ({}))) as { message?: string })
      : {};

    if (!response?.ok) {
      setState("error");
      setMessage(result.message ?? "We couldn’t add you just now. Please try again.");
      return;
    }

    form.reset();
    setState("success");
    setMessage(result.message ?? "You’re on the list. Look for the next monthly edition.");
    onSuccess?.();
  }

  if (state === "success") {
    return (
      <div className="flex items-start gap-3 border-l-2 border-primary pl-4" role="status">
        <Check className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
        <p className="text-sm leading-relaxed text-ink">{message}</p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className={compact ? "space-y-3" : "space-y-4"}>
      <label htmlFor={emailId} className="sr-only">
        Email address
      </label>
      <div className={compact ? "flex flex-col gap-2 sm:flex-row" : "grid gap-2 sm:grid-cols-[1fr_auto]"}>
        <div className="relative min-w-0">
          <Mail
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
            aria-hidden="true"
          />
          <input
            id={emailId}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            required
            maxLength={254}
            placeholder="you@example.com"
            className="min-h-11 w-full border border-border bg-paper py-2.5 pl-10 pr-3 text-sm text-ink placeholder:text-muted-foreground/75 transition-colors focus:border-primary focus:outline-none"
          />
        </div>
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />
        <button
          type="submit"
          disabled={state === "submitting"}
          className="action-primary whitespace-nowrap disabled:cursor-wait disabled:opacity-65"
        >
          {state === "submitting" ? "Joining…" : "Join the list"}
          {state !== "submitting" ? <ArrowRight className="h-4 w-4" aria-hidden="true" /> : null}
        </button>
      </div>
      <p className="text-xs leading-relaxed text-muted-foreground">
        One edition at the start of each month. By joining, you confirm you’re 13 or older or have a parent or guardian’s permission. Unsubscribe anytime.
      </p>
      {state === "error" ? (
        <p className="text-sm font-medium text-primary" role="alert">
          {message}
        </p>
      ) : null}
    </form>
  );
}

const POPUP_STORAGE_KEY = "snhs-newsletter-invitation-v1";

function invitationWasSeen(): boolean {
  try {
    return Boolean(window.localStorage.getItem(POPUP_STORAGE_KEY));
  } catch {
    return false;
  }
}

function rememberInvitation(value: "dismissed" | "subscribed") {
  try {
    window.localStorage.setItem(POPUP_STORAGE_KEY, value);
  } catch {
    // Storage can be unavailable in tightly restricted browsers; dismissal still works for this page view.
  }
}

export function NewsletterPopup() {
  const [open, setOpen] = useState(false);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (invitationWasSeen()) return;

    const timer = window.setTimeout(() => setOpen(true), 12_000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") dismiss();
      if (event.key !== "Tab") return;

      const focusable = dialogRef.current?.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      );
      if (!focusable?.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  function dismiss() {
    rememberInvitation("dismissed");
    setOpen(false);
  }

  function complete() {
    rememberInvitation("subscribed");
    window.setTimeout(() => setOpen(false), 1200);
  }

  if (!open) return null;

  return (
    <div
      className="newsletter-backdrop fixed inset-0 z-[120] grid overflow-y-auto place-items-end bg-ink/65 p-3 sm:place-items-center sm:p-6"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) dismiss();
      }}
    >
      <section
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="newsletter-title"
        aria-describedby="newsletter-description"
        className="newsletter-dialog relative max-h-[calc(100svh-1.5rem)] w-full max-w-[42rem] overflow-y-auto border border-paper/30 bg-paper shadow-[var(--shadow-lg)] sm:max-h-[calc(100svh-3rem)]"
      >
        <button
          ref={closeButtonRef}
          type="button"
          onClick={dismiss}
          className="absolute right-3 top-3 z-20 grid h-10 w-10 place-items-center border border-border bg-paper text-ink transition-colors hover:border-primary hover:text-primary sm:right-5 sm:top-5"
          aria-label="Close newsletter invitation"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="grid sm:grid-cols-[0.34fr_0.66fr]">
          <div className="relative hidden overflow-hidden border-r border-border bg-primary p-7 text-white sm:flex sm:flex-col sm:justify-between">
            <p className="eyebrow text-white/75">Monthly field notes</p>
            <p className="display -ml-1 text-[5.5rem] leading-none" aria-hidden="true">
              01
            </p>
            <p className="font-mono text-[0.65rem] uppercase tracking-[0.12em] text-white/75">
              Blog / People / Events
            </p>
          </div>

          <div className="relative p-6 pb-7 pt-16 sm:p-10 sm:pr-12">
            <p className="eyebrow mb-4 text-primary">From the chapter notebook</p>
            <h2 id="newsletter-title" className="display max-w-md text-[2.25rem] leading-[1.03] text-ink sm:text-[2.8rem]">
              One month of science, in one thoughtful read.
            </h2>
            <p id="newsletter-description" className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
              Get the month’s new story, student and alumni spotlights, and the event to know about—sent at the start of each month.
            </p>
            <div className="mt-7 border-t border-border pt-6">
              <NewsletterSignup onSuccess={complete} />
            </div>
            <button
              type="button"
              onClick={dismiss}
              className="mt-5 text-xs font-medium text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-ink"
            >
              Not right now
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
