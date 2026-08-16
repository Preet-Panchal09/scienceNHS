import Link from "next/link";
import { Suspense } from "react";

interface PageProps {
  searchParams: Promise<{
    token?: string;
    status?: string;
    message?: string;
  }>;
}

interface NewsletterConfirmContentProps {
  searchParams: PageProps["searchParams"];
}

function NewsletterConfirmLoading() {
  return (
    <main className="mx-auto flex min-h-screen max-w-3xl items-center justify-center px-6 py-16">
      <section className="w-full border border-border bg-paper p-10 shadow-[var(--shadow-lg)]">
        <p className="eyebrow text-primary">Center Grove Science NHS</p>

        <h1 className="display mt-4 text-4xl text-ink">
          Loading confirmation...
        </h1>

        <p className="mt-4 text-muted-foreground">
          Please wait while we load your newsletter confirmation.
        </p>
      </section>
    </main>
  );
}

async function NewsletterConfirmContent({
  searchParams,
}: NewsletterConfirmContentProps) {
  const params = await searchParams;

  const token = params.token ?? "";
  const status = params.status ?? "";
  const message = params.message ?? "";

  const missingToken = !token && !status;

  return (
    <main className="mx-auto flex min-h-screen max-w-3xl items-center justify-center px-6 py-16">
      <section className="w-full border border-border bg-paper p-10 shadow-[var(--shadow-lg)]">
        <p className="eyebrow text-primary">
          Center Grove Science NHS
        </p>

        {status === "success" ? (
          <>
            <h1 className="display mt-4 text-4xl text-ink">
              Newsletter signup confirmed
            </h1>

            <p className="mt-4 text-muted-foreground">
              {message ||
                "You are on the list. Look for a welcome email and the next monthly edition."}
            </p>

            <Link
              href="/"
              className="mt-8 inline-block action-primary"
            >
              Return to the homepage
            </Link>
          </>
        ) : status === "error" || missingToken ? (
          <>
            <h1 className="display mt-4 text-4xl text-ink">
              Confirmation failed
            </h1>

            <p className="mt-4 text-muted-foreground">
              {message ||
                "The confirmation link is invalid or has expired."}
            </p>

            <Link
              href="/"
              className="mt-8 inline-block action-primary"
            >
              Return to the homepage
            </Link>
          </>
        ) : (
          <>
            <h1 className="display mt-4 text-4xl text-ink">
              Confirm your newsletter signup
            </h1>

            <p className="mt-4 text-muted-foreground">
              Click the button below to join the monthly newsletter.
            </p>

            <form
              method="POST"
              action="/api/newsletter/confirm"
              className="mt-8"
            >
              <input
                type="hidden"
                name="token"
                value={token}
              />

              <button
                type="submit"
                className="action-primary"
              >
                Confirm newsletter signup
              </button>
            </form>

            <Link
              href="/"
              className="mt-6 block text-sm underline underline-offset-4"
            >
              Return to the homepage
            </Link>
          </>
        )}
      </section>
    </main>
  );
}

export default function NewsletterConfirmPage({
  searchParams,
}: PageProps) {
  return (
    <Suspense fallback={<NewsletterConfirmLoading />}>
      <NewsletterConfirmContent searchParams={searchParams} />
    </Suspense>
  );
}