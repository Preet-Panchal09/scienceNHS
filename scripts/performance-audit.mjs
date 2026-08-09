import { chromium, devices } from "playwright";
import path from "node:path";
import { writeFile } from "node:fs/promises";

const outputDir = process.argv[2] ?? process.cwd();
const label = process.argv[3] ?? "audit";
const baseURL = process.argv[4] ?? "http://localhost:3000";

const profiles = [
  {
    name: "mobile",
    context: {
      ...devices["Pixel 7"],
      locale: "en-US",
    },
  },
  {
    name: "desktop",
    context: {
      viewport: { width: 1440, height: 900 },
      deviceScaleFactor: 1,
      locale: "en-US",
    },
  },
];

const routes = ["/", "/events", "/about", "/events/elementary-science-lab-night-25-26"];
const browser = await chromium.launch({ headless: true });
const results = [];

for (const profile of profiles) {
  for (const route of routes) {
    const context = await browser.newContext(profile.context);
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

    await page.addInitScript(() => {
      window.__auditVitals = { cls: 0, lcp: 0, lcpElement: "", inp: 0 };
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          window.__auditVitals.lcp = entry.startTime;
          const element = entry.element;
          window.__auditVitals.lcpElement = element
            ? `${element.tagName.toLowerCase()}${element.id ? `#${element.id}` : ""}.${String(element.className ?? "").trim().replaceAll(/\s+/g, ".")}`
            : "";
        }
      }).observe({ type: "largest-contentful-paint", buffered: true });
      new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (!entry.hadRecentInput) window.__auditVitals.cls += entry.value;
        }
      }).observe({ type: "layout-shift", buffered: true });
      try {
        new PerformanceObserver((list) => {
          for (const entry of list.getEntries()) {
            window.__auditVitals.inp = Math.max(window.__auditVitals.inp, entry.duration);
          }
        }).observe({ type: "event", buffered: true, durationThreshold: 16 });
      } catch {}
    });

    await page.goto(`${baseURL}${route}`, { waitUntil: "domcontentloaded" });
    await page.waitForTimeout(2500);

    if (profile.name === "mobile") {
      const menu = page.getByRole("button", { name: "Open navigation menu" });
      if (await menu.isVisible()) {
        await menu.click();
        await page.waitForTimeout(350);
        await page.getByRole("button", { name: "Close navigation menu" }).click();
      }
    } else {
      await page.mouse.move(30, 30);
      await page.mouse.click(30, 30);
    }
    await page.waitForTimeout(300);

    const metrics = await page.evaluate(() => {
      const navigation = performance.getEntriesByType("navigation")[0];
      const resources = performance.getEntriesByType("resource");
      const totals = {};
      for (const resource of resources) {
        const type = resource.initiatorType || "other";
        totals[type] ??= { requests: 0, transfer: 0, decoded: 0 };
        totals[type].requests += 1;
        totals[type].transfer += resource.transferSize || 0;
        totals[type].decoded += resource.decodedBodySize || 0;
      }
      const images = resources
        .filter((resource) => resource.initiatorType === "img")
        .map((resource) => ({
          name: new URL(resource.name).pathname + new URL(resource.name).search,
          transfer: resource.transferSize || 0,
          decoded: resource.decodedBodySize || 0,
          start: Math.round(resource.startTime),
          duration: Math.round(resource.duration),
        }))
        .sort((a, b) => b.transfer - a.transfer);
      const scripts = resources
        .filter((resource) => resource.initiatorType === "script")
        .map((resource) => ({
          name: new URL(resource.name).pathname,
          transfer: resource.transferSize || 0,
          decoded: resource.decodedBodySize || 0,
        }))
        .sort((a, b) => b.transfer - a.transfer);
      return {
        title: document.title,
        fcp: performance.getEntriesByName("first-contentful-paint")[0]?.startTime ?? 0,
        ttfb: navigation?.responseStart ?? 0,
        domContentLoaded: navigation?.domContentLoadedEventEnd ?? 0,
        load: navigation?.loadEventEnd ?? 0,
        totalTransfer: navigation?.transferSize + resources.reduce((sum, item) => sum + (item.transferSize || 0), 0),
        totals,
        images,
        scripts,
        vitals: window.__auditVitals,
        imageCount: document.images.length,
        incompleteImages: [...document.images].filter((image) => !image.complete).length,
        nextErrorOverlay: Boolean(document.querySelector("[data-nextjs-dialog]")),
      };
    });

    const slug = route === "/" ? "home" : route.slice(1).replaceAll("/", "-");
    await page.evaluate(async () => {
      const step = Math.max(300, Math.floor(window.innerHeight * 0.75));
      for (let top = 0; top < document.documentElement.scrollHeight; top += step) {
        window.scrollTo(0, top);
        await new Promise((resolve) => window.setTimeout(resolve, 60));
      }
      window.scrollTo(0, 0);
      await new Promise((resolve) => window.setTimeout(resolve, 120));
    });
    await page.screenshot({
      path: path.join(outputDir, `${label}-${profile.name}-${slug}.png`),
      fullPage: true,
    });
    results.push({ profile: profile.name, route, errors, ...metrics });
    await context.close();
  }
}

await browser.close();
await writeFile(path.join(outputDir, `${label}.json`), JSON.stringify(results, null, 2));
console.table(results.map((result) => ({
  profile: result.profile,
  route: result.route,
  fcp: Math.round(result.fcp),
  lcp: Math.round(result.vitals.lcp),
  cls: Number(result.vitals.cls.toFixed(4)),
  inp: Math.round(result.vitals.inp),
  ttfb: Math.round(result.ttfb),
  transferKiB: Math.round(result.totalTransfer / 1024),
  scriptKiB: Math.round((result.totals.script?.transfer ?? 0) / 1024),
  errors: result.errors.length,
})));

if (results.some((result) => result.errors.length > 0 || result.nextErrorOverlay)) {
  process.exitCode = 1;
}
