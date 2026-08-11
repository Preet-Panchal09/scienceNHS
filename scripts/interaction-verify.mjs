import { chromium, devices } from "playwright";
import { writeFile } from "node:fs/promises";
import path from "node:path";

const outputDir = process.argv[2] ?? process.cwd();
const baseURL = process.argv[3] ?? "http://localhost:3000";
const browser = await chromium.launch({ headless: true });
const report = [];

function isEventDetailHref(href) {
  if (!href) return false;

  const url = new URL(href, baseURL);
  const segments = url.pathname.split("/").filter(Boolean);
  return (
    url.origin === new URL(baseURL).origin &&
    segments.length === 2 &&
    segments[0] === "events" &&
    !segments[1].includes(".")
  );
}

for (const profile of [
  { name: "mobile", options: { ...devices["Pixel 7"] } },
  { name: "desktop", options: { viewport: { width: 1440, height: 900 } } },
]) {
  const context = await browser.newContext(profile.options);
  await context.addInitScript(() => {
    window.localStorage.setItem("snhs-newsletter-invitation-v1", "dismissed");
  });
  const page = await context.newPage();
  const errors = [];
  page.on("console", (message) => {
    if (message.type() === "error" || message.type() === "warning") {
      errors.push(`${message.type()}: ${message.text()}`);
    }
  });
  page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));

  await page.goto(baseURL, { waitUntil: "domcontentloaded" });
  if (profile.name === "mobile") {
    await page.getByRole("button", { name: "Open navigation menu" }).click();
    await page.getByRole("link", { name: "About" }).last().waitFor();
    await page.getByRole("button", { name: "Close navigation menu" }).click();
  }

  const homeGalleryButton = page
    .locator('section[aria-labelledby="gallery-heading"]')
    .getByRole("button")
    .first();
  await homeGalleryButton.scrollIntoViewIfNeeded();
  await homeGalleryButton.click();
  await page.locator(".pswp--open").waitFor();
  await page.waitForTimeout(300);
  const homeLightboxSrc = await page.locator(".pswp__img[src]").first().getAttribute("src");
  await page.keyboard.press("Escape");
  await page.locator(".pswp--open").waitFor({ state: "detached" });

  await page.goto(`${baseURL}/events`, { waitUntil: "domcontentloaded" });
  const yearButtons = page.locator('section[aria-label="Filter events by school year"] button');
  const yearCount = await yearButtons.count();
  if (yearCount > 1) {
    await yearButtons.last().click();
    if ((await yearButtons.last().getAttribute("aria-pressed")) !== "true") {
      throw new Error(`${profile.name}: event year filter did not update`);
    }
  }
  const eventLinks = page.locator('a[href^="/events/"]');
  let eventDetailHref = null;
  for (let index = 0; index < (await eventLinks.count()); index += 1) {
    const href = await eventLinks.nth(index).getAttribute("href");
    if (isEventDetailHref(href)) {
      eventDetailHref = href;
      await eventLinks.nth(index).click();
      break;
    }
  }
  if (!eventDetailHref) {
    throw new Error(`${profile.name}: no event detail link was available`);
  }
  await page.waitForURL((url) => isEventDetailHref(url.toString()));
  await page.getByRole("heading", { level: 1 }).waitFor();

  const eventCarousel = page.getByRole("region", { name: "Event photos" });
  await eventCarousel.scrollIntoViewIfNeeded();
  const eventLightboxButton = eventCarousel.getByRole("button", { name: /^Open .*photo \d+ of \d+$/ }).first();
  await eventLightboxButton.click();
  await page.locator('.gallery-viewer[data-open="true"]').waitFor();
  await page.waitForTimeout(550);
  const eventLightboxSrc = await page.locator(".gallery-viewer__media img[src]").getAttribute("src");
  await page.keyboard.press("Escape");
  await page.locator(".gallery-viewer").waitFor({ state: "detached" });

  await page.goto(`${baseURL}/about`, { waitUntil: "domcontentloaded" });
  const aboutGalleryButton = page
    .getByRole("region", { name: "Club photo gallery" })
    .getByRole("button", { name: /^Open .*photo \d+ of \d+$/ })
    .first();
  await aboutGalleryButton.scrollIntoViewIfNeeded();
  await aboutGalleryButton.click();
  await page.locator('.gallery-viewer[data-open="true"]').waitFor();
  await page.waitForTimeout(550);
  const aboutLightboxSrc = await page.locator(".gallery-viewer__media img[src]").getAttribute("src");
  await page.keyboard.press("Escape");
  await page.locator(".gallery-viewer").waitFor({ state: "detached" });

  await page.screenshot({
    path: path.join(outputDir, `verified-${profile.name}-about.png`),
    fullPage: true,
  });

  report.push({
    profile: profile.name,
    errors,
    navigation: "pass",
    eventFilter: "pass",
    eventPage: "pass",
    lightboxes: "pass",
    lightboxSources: [homeLightboxSrc, eventLightboxSrc, aboutLightboxSrc],
    optimizedLightboxImages: [homeLightboxSrc, eventLightboxSrc, aboutLightboxSrc]
      .every((src) => src?.includes("/_next/image?")),
  });
  await context.close();
}

await browser.close();
await writeFile(path.join(outputDir, "interaction-verification.json"), JSON.stringify(report, null, 2));
console.table(report);

if (
  report.some(
    (entry) =>
      entry.errors.length > 0 ||
      entry.navigation !== "pass" ||
      entry.eventFilter !== "pass" ||
      entry.eventPage !== "pass" ||
      entry.lightboxes !== "pass" ||
      !entry.optimizedLightboxImages
  )
) {
  process.exitCode = 1;
}
