const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const siteUrl = new URL(configuredSiteUrl).origin;

const defaultJournalSubmissionUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSeuTa-uBT99DWB_W7byDkXrZN9UnlANalb_iqJMvpvSi_KBWg/viewform";

const defaultShowcaseNominationUrl =
  "https://docs.google.com/forms/d/e/1FAIpQLSd2yIcGNCsPyjRw26tpHRcIN9xP53_K8Zzam5YUMUGAffV8cQ/viewform?usp=publish-editor";

const configuredJournalSubmissionUrl =
  process.env.NEXT_PUBLIC_JOURNAL_SUBMISSION_URL?.trim() ||
  defaultJournalSubmissionUrl;

const configuredShowcaseNominationUrl =
  process.env.NEXT_PUBLIC_SHOWCASE_NOMINATION_URL?.trim() ||
  defaultShowcaseNominationUrl;

function isGoogleFormUrl(value: string): boolean {
  if (!value) return false;

  try {
    const url = new URL(value);
    return (
      url.protocol === "https:" &&
      (url.hostname === "forms.gle" || url.hostname === "docs.google.com")
    );
  } catch {
    return false;
  }
}

export const journalSubmissionUrl = isGoogleFormUrl(
  configuredJournalSubmissionUrl
)
  ? configuredJournalSubmissionUrl
  : "";

export const showcaseNominationUrl = isGoogleFormUrl(
  configuredShowcaseNominationUrl
)
  ? configuredShowcaseNominationUrl
  : "";
