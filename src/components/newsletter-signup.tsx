"use client";

import { SubmitEvent, useEffect, useId, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Mail, X } from "lucide-react";
import { DIALOG_FOCUSABLE_SELECTOR, focusTrapTargetIndex } from "@/lib/newsletter-popup";

type SignupState = "idle" | "submitting" | "success" | "error";

interface NewsletterSignupProps {
  compact?: boolean;
  onSuccess?: () => void;
}

export function NewsletterSignup({ compact = false, onSuccess }: NewsletterSignupProps) {
  const emailId = useId();
  const [state, setState] = useState<SignupState>("idle");
  const [message, setMessage] = useState("");

  async function handleSubmit(event: React.SubmitEvent<HTMLFormElement>) {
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

    console.log("Newsletter API response:", {
      status: response?.status,
      ok: response?.ok,
      result,
    });
    
    if (!response?.ok) {
      setState("error");
      setMessage(
        result.message ?? "We couldn't add you just now. Please try again.",
      );
      return;
    }

    form.reset();
    setState("success");
    setMessage(
      result.message ??
        "Check your inbox for a confirmation link. You are not subscribed until you confirm.",
    );
    onSuccess?.();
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
        One edition at the start of each month. You must be 13 or older to
        subscribe directly. Unsubscribe anytime. Read the{" "}
        <Link href="/legal/privacy" className="underline underline-offset-2 hover:text-ink">
          Privacy Notice
        </Link>{" "}
        and{" "}
        <Link href="/legal/terms" className="underline underline-offset-2 hover:text-ink">
          Terms of Use
        </Link>
        .
      </p>
      {state === "error" ? (
        <p className="text-sm font-medium text-primary" role="alert">
          {message}
        </p>
      ) : state === "success" ? (
        <div
          className="flex items-start gap-3 border-l-2 border-primary pl-4"
          role="status"
          aria-live="polite"
        >
          <Check
            className="mt-0.5 h-4 w-4 shrink-0 text-primary"
            aria-hidden="true"
          />
          <div>
            <p className="text-sm font-medium text-ink">Check your inbox</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
              {message}
            </p>
          </div>
        </div>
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
  const dialogId = useId();
  const titleId = useId();
  const descriptionId = useId();
  const [invitationVisible, setInvitationVisible] = useState(false);
  const [open, setOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (invitationWasSeen()) return;

    const timer = window.setTimeout(() => {
      if (document.visibilityState === "visible") setInvitationVisible(true);
    }, 12_000);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (!open) return;

    const dialog = dialogRef.current;
    if (!dialog) return;
    const trigger = triggerRef.current;
    if (!dialog.open) dialog.showModal();

    const siblings = Array.from(document.body.children)
      .filter((element): element is HTMLElement => element instanceof HTMLElement && element !== dialog)
      .map((element) => ({ element, inert: element.inert, ariaHidden: element.getAttribute("aria-hidden") }));
    for (const { element } of siblings) {
      element.inert = true;
      element.setAttribute("aria-hidden", "true");
    }
    closeButtonRef.current?.focus({ preventScroll: true });

    return () => {
      if (dialog.open) dialog.close();
      for (const { element, inert, ariaHidden } of siblings) {
        element.inert = inert;
        if (ariaHidden === null) element.removeAttribute("aria-hidden");
        else element.setAttribute("aria-hidden", ariaHidden);
      }
      trigger?.focus({ preventScroll: true });
    };
  }, [open]);

  function dismissInvitation() {
    rememberInvitation("dismissed");
    setInvitationVisible(false);
  }

  function complete() {
    rememberInvitation("subscribed");
    window.setTimeout(() => {
      setOpen(false);
      window.requestAnimationFrame(() => setInvitationVisible(false));
    }, 3000);
  }

  if (!invitationVisible) return null;

  return (
    <>
      <aside className="fixed bottom-3 right-3 z-[110] w-[min(22rem,calc(100vw-1.5rem))] border border-border bg-paper p-4 shadow-[var(--shadow-md)] sm:bottom-6 sm:right-6" aria-label="Newsletter invitation">
        <div className="flex items-start gap-4">
          <div className="min-w-0 flex-1">
            <p className="eyebrow text-primary">Monthly field notes</p>
            <p className="mt-1 text-sm leading-relaxed text-ink">One thoughtful read from Science NHS each month.</p>
            <button ref={triggerRef} type="button" onClick={() => setOpen(true)} aria-haspopup="dialog" aria-controls={dialogId} aria-expanded={open} className="mt-3 inline-flex min-h-10 items-center gap-2 text-sm font-semibold text-primary underline decoration-primary/40 underline-offset-4 transition-colors hover:text-ink">
              Read the invitation <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
          <button type="button" onClick={dismissInvitation} className="grid h-10 w-10 shrink-0 place-items-center border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary" aria-label="Dismiss newsletter invitation">
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </aside>

      {open ? <dialog
        id={dialogId}
        ref={dialogRef}
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        className="newsletter-modal m-0 h-[100svh] max-h-none w-screen max-w-none place-items-end overflow-y-auto border-0 bg-transparent p-3 text-ink sm:place-items-center sm:p-6"
        onCancel={(event) => { event.preventDefault(); setOpen(false); }}
        onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false); }}
        onKeyDown={(event) => {
          if (event.key !== "Tab") return;
          const focusable = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(DIALOG_FOCUSABLE_SELECTOR));
          const target = focusTrapTargetIndex(focusable.length, focusable.indexOf(document.activeElement as HTMLElement), event.shiftKey);
          if (target === null) return;
          event.preventDefault();
          focusable[target]?.focus();
        }}
      >
      <section className="newsletter-dialog relative max-h-[calc(100svh-1.5rem)] w-full max-w-[42rem] overflow-y-auto border border-paper/30 bg-paper shadow-[var(--shadow-lg)] sm:max-h-[calc(100svh-3rem)]">
        <button
          ref={closeButtonRef}
          type="button"
          onClick={() => setOpen(false)}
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
            <h2 id={titleId} className="display max-w-md text-[2.25rem] leading-[1.03] text-ink sm:text-[2.8rem]">
              One month of science, in one thoughtful read.
            </h2>
            <p id={descriptionId} className="mt-5 max-w-lg text-sm leading-relaxed text-muted-foreground sm:text-base">
              Get the month's new story, student and alumni spotlights, and the event to know about—sent at the start of each month.
            </p>
            <div className="mt-7 border-t border-border pt-6">
              <NewsletterSignup onSuccess={complete} />
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="mt-5 text-xs font-medium text-muted-foreground underline decoration-border underline-offset-4 transition-colors hover:text-ink"
            >
              Back to the page
            </button>
          </div>
        </div>
      </section>
      </dialog> : null}
    </>
  );
}
