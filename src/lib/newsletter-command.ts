export interface NewsletterDraftCommandResult {
  issue?: string;
  broadcastId?: string;
  created?: boolean;
  status?: string;
}

interface DraftResponse extends NewsletterDraftCommandResult {
  error?: string;
}

type Fetcher = (input: string, init?: RequestInit) => Promise<Response>;

export async function requestNewsletterDraft(
  siteOrigin: string,
  draftSecret: string,
  fetcher: Fetcher = fetch
): Promise<NewsletterDraftCommandResult> {
  const endpoint = new URL("/api/newsletter/draft", siteOrigin);
  const response = await fetcher(endpoint.toString(), {
    method: "POST",
    headers: {
      accept: "application/json",
      authorization: `Bearer ${draftSecret}`,
    },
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
