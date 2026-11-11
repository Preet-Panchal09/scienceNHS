/**
 * End-to-end check for the private content desk.
 *
 * Touches only rows whose ids/slugs/collection are the fixed zz-admin-test-*
 * values below. Refuses to run unless ADMIN_E2E=1. Deletes those rows at the
 * end, including after a failure, and checks that none remain.
 *
 * Does not write the five public site documents.
 */
import { createClient } from "@supabase/supabase-js";
import { chromium } from "playwright";

const EVENT_ID = "zz-admin-test-event";
const BLOG_SLUG = "zz-admin-test-post";
const JOURNAL_SLUG = "zz-admin-test-journal";
const SHOWCASE_ID = "zz-admin-test-spotlight";
const GALLERY_COLLECTION = `event:${EVENT_ID}`;

if (process.env.ADMIN_E2E !== "1") {
  console.error("Refusing to run. Set ADMIN_E2E=1 to touch the configured Supabase project.");
  process.exit(1);
}

const baseUrl = process.env.DESK_BASE_URL ?? "http://127.0.0.1:3456";
const pathSegment = process.env.ADMIN_DASHBOARD_PATH;
const password = process.env.ADMIN_PASSWORD;
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

if (!pathSegment || !password || !supabaseUrl || !serviceKey) {
  console.error("Missing desk or Supabase environment.");
  process.exit(1);
}

const supabase = createClient(supabaseUrl, serviceKey, {
  auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
});

function assertTestId(value) {
  if (!value.startsWith("zz-admin-test-") && value !== GALLERY_COLLECTION) {
    throw new Error(`Refusing to touch unexpected id ${value}`);
  }
}

async function cleanup() {
  assertTestId(EVENT_ID);
  assertTestId(BLOG_SLUG);
  assertTestId(JOURNAL_SLUG);
  assertTestId(SHOWCASE_ID);
  assertTestId(GALLERY_COLLECTION);
  const results = await Promise.all([
    supabase.from("gallery_items").delete().eq("collection_key", GALLERY_COLLECTION).select("collection_key"),
    supabase.from("events").delete().eq("id", EVENT_ID).select("id"),
    supabase.from("blog_posts").delete().eq("slug", BLOG_SLUG).select("slug"),
    supabase.from("journal_entries").delete().eq("slug", JOURNAL_SLUG).select("slug"),
    supabase.from("showcases").delete().eq("id", SHOWCASE_ID).select("id"),
  ]);
  for (const result of results) {
    if (result.error) throw new Error(result.error.message);
  }
}

async function remaining() {
  const [events, blogs, journal, showcases, gallery] = await Promise.all([
    supabase.from("events").select("id").eq("id", EVENT_ID),
    supabase.from("blog_posts").select("slug").eq("slug", BLOG_SLUG),
    supabase.from("journal_entries").select("slug").eq("slug", JOURNAL_SLUG),
    supabase.from("showcases").select("id").eq("id", SHOWCASE_ID),
    supabase.from("gallery_items").select("collection_key").eq("collection_key", GALLERY_COLLECTION),
  ]);
  for (const result of [events, blogs, journal, showcases, gallery]) {
    if (result.error) throw new Error(result.error.message);
  }
  return {
    events: events.data ?? [],
    blogs: blogs.data ?? [],
    journal: journal.data ?? [],
    showcases: showcases.data ?? [],
    gallery: gallery.data ?? [],
  };
}

function desk(pathname = "") {
  return `${baseUrl}/${pathSegment}${pathname}`;
}

function visible(page, selector) {
  return page.locator(selector).filter({ visible: true });
}

async function save(page, button) {
  await page.getByRole("button", { name: button, exact: true }).click();
  await page.getByText(/Saved\.|Changes saved\./).waitFor();
}

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage();
page.setDefaultTimeout(60_000);
page.setDefaultNavigationTimeout(60_000);
let failed = false;

try {
  await cleanup();
  const before = await remaining();
  if (Object.values(before).some((rows) => rows.length > 0)) {
    throw new Error(`Test rows still exist before the run: ${JSON.stringify(before)}`);
  }

  const home = await page.goto(baseUrl);
  if (!home?.ok()) throw new Error(`Home returned ${home?.status()}`);
  const homeHtml = await page.content();
  if (homeHtml.includes(pathSegment)) throw new Error("The public home page mentions the desk path.");

  const missing = await page.goto(`${baseUrl}/not-a-real-desk-path`);
  if (missing?.status() !== 404) throw new Error(`Unknown path returned ${missing?.status()}`);

  const login = await page.goto(desk());
  if (!login?.ok()) throw new Error(`Desk login returned ${login?.status()}`);
  const robots = await login.headerValue("x-robots-tag");
  if (!robots?.includes("noindex")) throw new Error(`Missing noindex header: ${robots}`);
  if (!(await page.locator('meta[name="robots"]').getAttribute("content"))?.includes("noindex")) {
    throw new Error("Missing noindex meta tag.");
  }

  await visible(page, "#password").fill("wrong-password-value");
  await page.getByRole("button", { name: "Sign in", exact: true }).click();
  await page.getByText("That password is not correct.").waitFor();

  await visible(page, "#password").fill(password);
  await page.getByRole("button", { name: "Sign in" }).click();
  await page.waitForURL(desk("/home"));
  await page.getByRole("heading", { name: "Overview" }).waitFor();

  await page.goto(desk("/site/leadership"));
  await page.getByRole("heading", { name: "Officers" }).waitFor();
  if (await page.getByRole("button", { name: "Save officers" }).count()) {
    // Read-only visit. Do not submit the public officers document.
  }

  await page.goto(desk("/events/new"));
  await visible(page, "#id").fill(EVENT_ID);
  await visible(page, "#title").fill("ZZ Admin Test Event");
  await visible(page, "#timeDisplay").fill("4:00 PM");
  await visible(page, "#locationName").fill("ZZ Admin Test Gym");
  await visible(page, "#descriptionShort").fill("Temporary dashboard test event.");
  await visible(page, "#primaryImage").fill("/photos/events/zz-admin-test/main.jpg");
  await save(page, "Create event");
  await page.getByRole("heading", { name: "ZZ Admin Test Event" }).waitFor();

  await visible(page, "#title").fill("ZZ Admin Test Event Updated");
  await save(page, "Save changes");
  await page.getByRole("heading", { name: "ZZ Admin Test Event Updated" }).waitFor();

  await page.goto(desk("/gallery/new"));
  await visible(page, "#collectionKey").fill(GALLERY_COLLECTION);
  await visible(page, "#sortOrder").fill("0");
  await visible(page, "#image").fill("/photos/events/zz-admin-test/one.jpg");
  await visible(page, "#label").fill("ZZ Admin Test Photo");
  await visible(page, "#sublabel").fill("Test");
  await save(page, "Add photo");
  await visible(page, "#label").fill("ZZ Admin Test Photo Updated");
  await save(page, "Save changes");
  await page.getByRole("heading", { name: "ZZ Admin Test Photo Updated" }).waitFor();
  await visible(page, "#confirm").check();
  await page.getByRole("button", { name: "Delete", exact: true }).click();
  await page.waitForURL(desk("/gallery?notice=deleted"));

  await page.goto(desk(`/events/${EVENT_ID}`));
  await visible(page, "#confirm").check();
  await page.getByRole("button", { name: "Delete", exact: true }).click();
  await page.waitForURL(desk("/events?notice=deleted"));

  await page.goto(desk("/blogs/new"));
  await visible(page, "#slug").fill(BLOG_SLUG);
  await visible(page, "#publishedAt").fill("2026-11-11");
  await visible(page, "#title").fill("ZZ Admin Test Post");
  await visible(page, "#author").fill("ZZ Admin Test");
  await visible(page, "#excerpt").fill("Temporary dashboard test post.");
  await visible(page, "#coverImage").fill("/photos/blogs/zz-admin-test.jpg");
  await visible(page, "#coverAlt").fill("Temporary cover");
  await visible(page, 'textarea[name="body.0.text"]').fill("Temporary body paragraph.");
  await save(page, "Create post");
  await visible(page, "#title").fill("ZZ Admin Test Post Updated");
  await save(page, "Save changes");
  await page.getByRole("heading", { name: "ZZ Admin Test Post Updated" }).waitFor();
  await visible(page, "#confirm").check();
  await page.getByRole("button", { name: "Delete", exact: true }).click();
  await page.waitForURL(desk("/blogs?notice=deleted"));

  await page.goto(desk("/journal/new"));
  await visible(page, "#slug").fill(JOURNAL_SLUG);
  await visible(page, "#publishedAt").fill("2026-11-11");
  await visible(page, "#title").fill("ZZ Admin Test Entry");
  await visible(page, "#coverImageHref").fill("/journals/ZZ%20Admin%20Test%20Entry/main.jpg");
  await visible(page, "#pdfHref").fill("/journals/ZZ%20Admin%20Test%20Entry/info.pdf");
  await visible(page, "#shortSummary").fill("Temporary journal summary.");
  await visible(page, "#longSummary").fill("Temporary long summary for the dashboard test only.");
  await save(page, "Create journal entry");
  await visible(page, "#title").fill("ZZ Admin Test Entry Updated");
  await save(page, "Save changes");
  await page.getByRole("heading", { name: "ZZ Admin Test Entry Updated" }).waitFor();
  await visible(page, "#confirm").check();
  await page.getByRole("button", { name: "Delete", exact: true }).click();
  await page.waitForURL(desk("/journal?notice=deleted"));

  await page.goto(desk("/showcases/new"));
  await visible(page, "#id").fill(SHOWCASE_ID);
  await visible(page, "#publishedAt").fill("2026-11-11");
  await visible(page, "#sortOrder").fill("900001");
  await visible(page, "#name").fill("ZZ Admin Test Spotlight");
  await visible(page, "#classYear").fill("2026");
  await visible(page, "#focus").fill("Testing");
  await visible(page, "#currentPath").fill("Not published");
  await visible(page, "#quote").fill("Temporary quote.");
  await visible(page, "#contribution").fill("Temporary contribution.");
  await visible(page, "#photo").fill("/photos/showcases/zz-admin-test.jpg");
  await save(page, "Create spotlight");
  await visible(page, "#name").fill("ZZ Admin Test Spotlight Updated");
  await save(page, "Save changes");
  await page.getByRole("heading", { name: "ZZ Admin Test Spotlight Updated" }).waitFor();
  await visible(page, "#confirm").check();
  await page.getByRole("button", { name: "Delete", exact: true }).click();
  await page.waitForURL(desk("/showcases?notice=deleted"));

  console.log("Dashboard create, edit, and delete checks passed.");
} catch (error) {
  failed = true;
  console.error(error instanceof Error ? error.stack ?? error.message : error);
  console.error((await page.locator("body").innerText().catch(() => "no page")).slice(0, 2000));
} finally {
  await browser.close();
  await cleanup();
  const after = await remaining();
  const leftover = Object.entries(after).filter(([, rows]) => rows.length > 0);
  if (leftover.length) {
    console.error("Test rows remain:", JSON.stringify(Object.fromEntries(leftover)));
    process.exit(1);
  }
  console.log("No zz-admin-test rows remain in Supabase.");
  if (failed) process.exit(1);
}
