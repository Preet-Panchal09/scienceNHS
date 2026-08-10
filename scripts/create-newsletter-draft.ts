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

if (!siteOrigin) {
  throw new Error("NEXT_PUBLIC_SITE_URL is required in .env.local.");
}
if (!draftSecret) {
  throw new Error("NEWSLETTER_DRAFT_SECRET is required in .env.local.");
}

const result = await requestNewsletterDraft(siteOrigin, draftSecret);

if (result.created) {
  console.log(
    `Created the ${result.issue} newsletter draft in Resend (${result.broadcastId}).`
  );
} else {
  console.log(
    `The ${result.issue} newsletter draft already exists in Resend (${result.broadcastId}).`
  );
}
