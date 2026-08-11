import { existsSync } from "node:fs";
import { loadEnvFile } from "node:process";
import { requestNewsletterDraft } from "../src/lib/newsletter-command.ts";

if (existsSync(".env.local")) {
  loadEnvFile(".env.local");
}

const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL?.trim();
const draftSecret =
  process.env.NEWSLETTER_DRAFT_SECRET?.trim() ||
  process.env.CRON_SECRET?.trim();
const args = process.argv.slice(2);
const force = args.includes("--force");

if (args.some((argument) => argument !== "--force")) {
  throw new Error("Usage: npm run newsletter:draft [-- --force]");
}

if (!siteOrigin) {
  throw new Error("NEXT_PUBLIC_SITE_URL is required in .env.local.");
}
if (!draftSecret) {
  throw new Error("NEWSLETTER_DRAFT_SECRET is required in .env.local.");
}

const result = await requestNewsletterDraft(siteOrigin, draftSecret, { force });

if (result.created) {
  console.log(
    `Created the ${result.issue} newsletter draft in Resend (${result.broadcastId}).`
  );
} else if (result.updated) {
  console.log(
    `Updated the ${result.issue} newsletter draft in Resend (${result.broadcastId}).`
  );
} else {
  const guidance =
    result.skippedReason === "existing-draft"
      ? "Your manual edits were preserved. Review the draft in Resend, or rerun with `npm run newsletter:draft -- --force` only if you intend to replace every editable field."
      : "Scheduled, sent, and other non-draft broadcasts cannot be changed by this command.";
  console.log(
    `The ${result.issue} newsletter broadcast already exists with status “${result.status}” and was not changed (${result.broadcastId}). ${guidance}`
  );
}
