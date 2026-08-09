import { chromium, devices } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const outputDir = process.argv[2] ?? process.cwd();
const baseURL = process.argv[3] ?? "http://localhost:3000";
const routes = [
  { path: "/legal", heading: "Clear rules. Plain language.", marker: "Terms of Use" },
  { path: "/legal/terms", heading: "Terms of Use", marker: "Support and future donations" },
  { path: "/legal/privacy", heading: "Privacy Notice", marker: "Cookies and tracking choices" },
  {
    path: "/legal/accessibility",
    heading: "Accessibility Statement",
    marker: "Report a barrier or request a format",
  },
  { path: "/donate", heading: "Help science reach beyond the classroom.", marker: "No payments are collected here." },
];
const profiles = [
  { name: "mobile", options: { ...devices["Pixel 7"] } },
  { name: "desktop", options: { viewport: { width: 1440, height: 900 } } },
];

await mkdir(outputDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
const report = [];

for (const profile of profiles) {
  const context = await browser.newContext(profile.options);
  await context.addInitScript(() => {
    window.localStorage.setItem("snhs-newsletter-invitation-v1", "dismissed");
  });

  for (const route of routes) {
    const page = await context.newPage();
    const errors = [];
    const blockedRequests = [];
    page.on("console", (message) => {
      if (
        message.type() === "error" &&
        !message.text().includes("net::ERR_NETWORK_ACCESS_DENIED")
      ) {
        errors.push(`console: ${message.text()}`);
      }
    });
    page.on("pageerror", (error) => errors.push(`pageerror: ${error.message}`));
    page.on("requestfailed", (request) => {
      if (request.failure()?.errorText === "net::ERR_NETWORK_ACCESS_DENIED") {
        blockedRequests.push(request.url());
      }
    });

    const response = await page.goto(`${baseURL}${route.path}`, {
      waitUntil: "domcontentloaded",
    });
    await page.waitForTimeout(450);
    await page.getByRole("heading", { level: 1, name: route.heading }).waitFor();
    await page.getByText(route.marker, { exact: true }).first().waitFor();

    if (profile.name === "mobile") {
      const menu = page.getByRole("button", { name: "Open navigation menu" });
      await menu.click();
      await page.getByRole("link", { name: "About" }).last().waitFor();
      await page.getByRole("button", { name: "Close navigation menu" }).click();
    }

    const state = await page.evaluate(() => ({
      contentLength: document.body.innerText.trim().length,
      errorOverlay: Boolean(
        document.querySelector(
          "[data-nextjs-dialog], .vite-error-overlay, #webpack-dev-server-client-overlay",
        ),
      ),
      horizontalOverflow: document.documentElement.scrollWidth > window.innerWidth + 1,
      title: document.title,
    }));

    await page.locator("footer").scrollIntoViewIfNeeded();
    await page.waitForTimeout(550);
    const footerPolicies = await page
      .locator('footer a[href^="/legal"]')
      .evaluateAll((links) => links.map((link) => link.textContent?.trim()));

    const slug = route.path.slice(1).replaceAll("/", "-") || "home";
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(120);
    await page.screenshot({
      path: path.join(outputDir, `legal-${profile.name}-${slug}.png`),
      fullPage: route.path !== "/legal/terms",
    });

    const passed =
      response?.status() === 200 &&
      state.contentLength > 500 &&
      !state.errorOverlay &&
      !state.horizontalOverflow &&
      errors.length === 0 &&
      footerPolicies.includes("Terms of Use") &&
      footerPolicies.includes("Privacy Notice") &&
      footerPolicies.includes("Accessibility");

    report.push({
      profile: profile.name,
      route: route.path,
      status: response?.status(),
      passed,
      ...state,
      footerPolicies,
      errors,
      blockedRequests,
    });
    await page.close();
  }

  const supportPage = await context.newPage();
  await supportPage.goto(`${baseURL}/donate`, { waitUntil: "domcontentloaded" });
  await supportPage.getByRole("link", { name: "Read support terms" }).click();
  await supportPage.waitForURL(/\/legal\/terms#support$/);
  await supportPage.locator("#support").waitFor();
  report.push({
    profile: profile.name,
    route: "/donate -> /legal/terms#support",
    status: 200,
    passed: await supportPage.locator("#support").isVisible(),
    errors: [],
  });
  await supportPage.close();
  await context.close();
}

await browser.close();
await writeFile(
  path.join(outputDir, "legal-verification.json"),
  JSON.stringify(report, null, 2),
);

console.table(
  report.map(({ profile, route, status, passed, horizontalOverflow, errors }) => ({
    profile,
    route,
    status,
    passed,
    overflow: horizontalOverflow ?? false,
    errors: errors.length,
  })),
);

if (report.some((entry) => !entry.passed)) {
  process.exitCode = 1;
}
