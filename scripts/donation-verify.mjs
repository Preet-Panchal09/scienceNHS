import { chromium, devices } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const outputDir = process.argv[2] ?? process.cwd();
const baseURL = process.argv[3] ?? "http://localhost:3000";
await mkdir(outputDir, { recursive: true });

const browser = await chromium.launch({ headless: true });
const report = [];

for (const profile of [
  { name: "mobile", options: { ...devices["Pixel 7"] } },
  { name: "desktop", options: { viewport: { width: 1440, height: 1000 } } },
]) {
  const context = await browser.newContext(profile.options);
  const page = await context.newPage();
  const errors = [];
  page.on("console", (message) => {
    if (
      message.type() === "error" &&
      !message.text().includes("ERR_NETWORK_ACCESS_DENIED")
    ) {
      errors.push(message.text());
    }
  });
  page.on("pageerror", (error) => errors.push(error.message));
  page.on("requestfailed", (request) => {
    if (request.url().startsWith(baseURL)) {
      errors.push(`${request.failure()?.errorText ?? "request failed"}: ${request.url()}`);
    }
  });

  await page.goto(`${baseURL}/donate`, { waitUntil: "networkidle" });
  await page.getByRole("heading", { name: "Small gifts become experiments students remember." }).waitFor();
  const newsletterClose = page.getByRole("button", { name: "Close newsletter invitation" });
  if (await newsletterClose.isVisible()) await newsletterClose.click();

  const checkoutButton = page.getByRole("button", { name: "Checkout opens after approval" });
  if (!(await checkoutButton.isDisabled())) {
    throw new Error(`${profile.name}: staged checkout button is enabled`);
  }

  await page.getByRole("button", { name: "$50" }).click();
  await page.getByText("$50.00", { exact: true }).waitFor();

  const customAmount = page.getByLabel("Or plan a custom amount");
  await customAmount.fill("4");
  await page.getByText("The future minimum donation will be $5.00.").waitFor();
  await customAmount.fill("42.75");
  await page.getByText("$42.75", { exact: true }).waitFor();

  const overlay = await page.locator("[data-nextjs-dialog]").count();
  if (overlay) throw new Error(`${profile.name}: Next.js error overlay detected`);
  if (errors.length) throw new Error(`${profile.name}: browser errors: ${errors.join(" | ")}`);

  const revealSections = page.locator("main .section-reveal");
  for (let index = 0; index < (await revealSections.count()); index += 1) {
    await revealSections.nth(index).scrollIntoViewIfNeeded();
    await page.waitForTimeout(550);
  }
  await page.evaluate(() => window.scrollTo({ top: 0, behavior: "instant" }));
  await page.waitForTimeout(100);
  if (await newsletterClose.isVisible()) await newsletterClose.click();

  await page.screenshot({
    path: path.join(outputDir, `donation-${profile.name}.png`),
    fullPage: true,
  });

  for (const route of ["success", "cancel"]) {
    await page.goto(`${baseURL}/donate/${route}`, { waitUntil: "networkidle" });
    await page.getByRole("heading", { level: 1 }).waitFor();
  }

  report.push({
    profile: profile.name,
    pageLoad: "pass",
    amountSelection: "pass",
    customValidation: "pass",
    checkoutDisabled: "pass",
    returnRoutes: "pass",
    consoleErrors: 0,
  });
  await context.close();
}

await browser.close();
await writeFile(
  path.join(outputDir, "donation-verification.json"),
  JSON.stringify(report, null, 2)
);
console.table(report);
