export interface NewsletterDraftCommandResult {
  issue?: string;
  broadcastId?: string;
  created?: boolean;
  updated?: boolean;
  status?: string;
  skippedReason?: "existing-draft" | "non-draft-status";
}

export interface NewsletterDraftCommandOptions {
  force?: boolean;
}

interface DraftResponse extends NewsletterDraftCommandResult {
  error?: string;
}

type Fetcher = (input: string, init?: RequestInit) => Promise<Response>;

export async function requestNewsletterDraft(
  siteOrigin: string,
  draftSecret: string,
  options: NewsletterDraftCommandOptions = {},
  fetcher: Fetcher = fetch
): Promise<NewsletterDraftCommandResult> {
  const endpoint = new URL("/api/newsletter/draft", siteOrigin);
  const response = await fetcher(endpoint.toString(), {
    method: "POST",
    headers: {
      accept: "application/json",
      authorization: `Bearer ${draftSecret}`,
      "content-type": "application/json",
    },
    body: JSON.stringify({ force: options.force === true }),
  });
  const result = (await response.json().catch(() => ({}))) as DraftResponse;

  if (!response.ok) {
    throw new Error(
      result.error ??
        `Newsletter draft request failed with HTTP ${response.status}.`
    );
  }

  return result;
}
