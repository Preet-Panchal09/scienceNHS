import Link from "next/link";
import { ExternalLink, Send } from "lucide-react";

interface JournalSubmissionCtaProps {
  submissionUrl: string;
  contactHref: string;
  compact?: boolean;
}

export function JournalSubmissionCta({
  submissionUrl,
  contactHref,
  compact = false,
}: JournalSubmissionCtaProps) {
  return (
    <section
      className={
        compact
          ? "border-l-4 border-primary bg-surface px-6 py-7"
          : "grain relative overflow-hidden border-y border-primary/30 bg-ink px-6 py-12 text-paper sm:px-10 lg:px-14 lg:py-16"
      }
      aria-labelledby={compact ? "journal-submit-compact" : "journal-submit"}
    >
      <div className={compact ? "" : "relative z-20 mx-auto max-w-5xl"}>
        <p className={compact ? "eyebrow mb-3 text-primary" : "eyebrow mb-4 text-primary"}>
          Your turn to investigate
        </p>
        <h2
          id={compact ? "journal-submit-compact" : "journal-submit"}
          className={
            compact
              ? "display text-2xl text-ink"
              : "display max-w-3xl text-[clamp(2rem,4.8vw,4.25rem)] leading-[1.02] text-paper"
          }
        >
          What science are you doing?
        </h2>
        <p
          className={
            compact
              ? "mt-4 max-w-2xl text-sm leading-6 text-muted-foreground"
              : "mt-5 max-w-2xl text-base leading-7 text-paper/70"
          }
        >
          Share an investigation, explanation, visual, or evidence-based
          reflection. The Science NHS editorial team reviews every submission
          before it is published.
        </p>

        {submissionUrl ? (
          <>
          <a
            href={submissionUrl}
            target="_blank"
            rel="noreferrer"
            className={
              compact
                ? "action-primary mt-6"
                : "mt-8 inline-flex min-h-12 items-center justify-center gap-2 border border-primary bg-primary px-6 py-3 text-sm font-semibold text-white transition-[background-color,transform] duration-150 ease-[var(--ease-out)] hover:-translate-y-0.5 hover:bg-[oklch(.43_.19_24)]"
            }
            aria-label="Submit to the Science NHS Journal using Google Forms (opens in a new tab)"
          >
            <Send className="h-4 w-4" aria-hidden="true" />
            Submit to the Journal
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
          <p className={compact ? "mt-4 text-xs leading-5 text-muted-foreground" : "mt-4 max-w-2xl text-xs leading-5 text-paper/65"}>
            This opens Google Forms in a new tab and may require Google sign-in.
            Google processes the information you submit. Read our{" "}
            <Link href="/legal/privacy" className="underline underline-offset-2">Privacy Notice</Link>{" "}
            and{" "}
            <Link href="/legal/terms#submissions" className="underline underline-offset-2">submission terms</Link>.
            If you cannot use the form, <a href={contactHref} className="underline underline-offset-2">email a faculty sponsor</a>.
          </p>
          </>
        ) : (
          <div
            className={
              compact
                ? "mt-6 border border-border bg-surface-soft px-4 py-3 text-sm text-muted-foreground"
                : "mt-8 max-w-xl border border-paper/20 bg-paper/5 px-5 py-4 text-sm text-paper/70"
            }
            role="status"
          >
            The submission form is being prepared. Check back soon to share
            your project.
          </div>
        )}
      </div>
    </section>
  );
}
