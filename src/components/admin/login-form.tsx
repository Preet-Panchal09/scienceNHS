"use client";

import { useActionState } from "react";
import { idleFormState, type AdminFormState } from "@/lib/admin/form-state";
import { FormAlerts } from "./messages";

type DeskAction = (state: AdminFormState, formData: FormData) => Promise<AdminFormState>;

export function LoginForm({ action }: { action: DeskAction }) {
  const [state, formAction, pending] = useActionState(action, idleFormState);
  return (
    <main id="main-content" className="flex flex-1 items-center bg-paper px-6 py-16">
      <form action={formAction} className="mx-auto w-full max-w-md border border-border bg-surface px-6 py-8">
        <p className="eyebrow text-primary">Science NHS</p>
        <h1 className="display mt-2 text-3xl text-ink">Content desk</h1>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
          Sign in to add, edit, or remove events and other site content. This page is not linked from the public website.
        </p>
        <div className="mt-6">
          <FormAlerts state={state} />
        </div>
        <label className="block text-sm font-semibold text-ink" htmlFor="password">
          Password
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="mt-1.5 w-full border border-border bg-paper px-3 py-2 text-sm outline-none ring-primary/30 focus-visible:ring-2"
          />
        </label>
        <button className="action-primary mt-6 w-full" type="submit" disabled={pending}>
          {pending ? "Checking…" : "Sign in"}
        </button>
      </form>
    </main>
  );
}

export function DeleteForm({
  action,
  noun,
}: {
  action: DeskAction;
  noun: string;
}) {
  const [state, formAction, pending] = useActionState(action, idleFormState);
  return (
    <form action={formAction} className="mt-10 border-t border-border pt-6">
      <h2 className="font-serif text-2xl text-ink">Delete</h2>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted-foreground">
        This removes the {noun} from the website. Image files that live in the project stay where they are.
      </p>
      <div className="mt-4">
        <FormAlerts state={state} />
      </div>
      <label className="mt-2 flex items-start gap-3 text-sm font-semibold text-ink" htmlFor="confirm">
        <input id="confirm" name="confirm" type="checkbox" value="yes" required className="mt-0.5 h-4 w-4 accent-[var(--primary)]" />
        Yes, delete this {noun}.
      </label>
      <button
        type="submit"
        disabled={pending}
        className="mt-4 inline-flex min-h-11 items-center border border-destructive px-4 text-sm font-semibold text-destructive disabled:opacity-60"
      >
        {pending ? "Deleting…" : "Delete"}
      </button>
    </form>
  );
}

export function SaveBar({ pending, label }: { pending: boolean; label: string }) {
  return (
    <div className="mt-8 flex flex-wrap gap-3">
      <button className="action-primary" type="submit" disabled={pending}>
        {pending ? "Saving…" : label}
      </button>
    </div>
  );
}
