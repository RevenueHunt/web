import { test, expect } from "@playwright/test";

const SHOPIFY_APP = "https://admin.shopify.com/apps/revenuehunt";

test.beforeEach(async ({ context, baseURL }) => {
  const origin = new URL(baseURL!).origin;
  await context.route("**/*", (route) => new URL(route.request().url()).origin === origin
    ? route.continue()
    : route.abort());
});

test.describe("without JavaScript", () => {
  test.use({ javaScriptEnabled: false });

  test("shows accurate switch instructions without a stuck or mismatched player", async ({ page }) => {
    await page.goto("/v3/?v=I-B,M-B");
    await expect(page.getByRole("heading", { name: "Explore the new RevenueHunt admin" })).toBeVisible();
    await expect(page.getByText("The video preview needs JavaScript.")).toBeVisible();
    await expect(page.locator(".v3-player")).toBeHidden();
    await expect(page.getByRole("heading", { name: "Shopping assistant" })).toBeHidden();
    await expect(page.getByText(/existing quizzes keep running.*aren’t migrated automatically/)).toBeVisible();
    await expect(page.getByText(/App settings → General.*only if the option is available/)).toBeVisible();
    await expect(page.getByRole("link", { name: "Open RevenueHunt in Shopify", exact: true })).toHaveAttribute("href", SHOPIFY_APP);
  });
});

test("the matched player sends only clip-level GA4 play, chapter, completion and CTA data", async ({ page }) => {
  const video = "I-A,M-A";
  const store = "Example Store";
  await page.addInitScript(() => {
    const w = window as Window & { gtag?: (...args: unknown[]) => void; dataLayer?: unknown[] };
    const dataLayer = w.dataLayer ??= [];
    // The production build defines its own gtag, which queues calls in the same dataLayer.
    w.gtag ??= (...args) => dataLayer.push(args);
    // Observe both CTA handlers without navigating to any Shopify account.
    window.addEventListener("click", (event) => {
      if ((event.target as HTMLElement).closest("[data-cta], [data-p=cta]")) event.preventDefault();
    });
  });
  await page.goto(`/v3/?v=${video}&store=${encodeURIComponent(store)}`);
  await expect(page.getByText(`Made for ${store} ·`)).toBeVisible();
  expect(new URL(page.url()).searchParams.has("store")).toBe(false);
  await expect(page.getByText("They aren’t migrated automatically.", { exact: false })).toBeVisible();
  const play = page.getByRole("button", { name: "Play · 0:38" });
  await play.click();
  await expect(page.locator("video.on")).toHaveJSProperty("paused", false);
  // Seek into the second chapter near the end; the media's ended event finishes the video.
  const bar = page.getByRole("slider", { name: "Seek" });
  await bar.press("End");
  await expect(page.locator('[data-p="time"]')).toHaveText("0:38 / 0:38");
  await expect(bar).toHaveAttribute("aria-valuetext", "0:38, Shopping assistant");
  const endCTA = page.locator('[data-p="cta"]');
  await endCTA.click();
  await page.locator("[data-cta]").click();

  const events = await page.evaluate(() => {
    const entries = (window as Window & { dataLayer?: ArrayLike<unknown>[] }).dataLayer ?? [];
    return entries.map((entry) => Array.from(entry)).filter(([type, name]) =>
      type === "event" && typeof name === "string" && name.startsWith("v3_video_"));
  });
  const at = expect.any(Number);
  expect(events).toEqual([
    ["event", "v3_video_play", { video, at }],
    ["event", "v3_video_chapter", { video, at, index: 0, id: "I-A", chapter: "Intro" }],
    ["event", "v3_video_chapter", { video, at, index: 1, id: "M-A", chapter: "Shopping assistant" }],
    ["event", "v3_video_complete", { video, at }],
    ["event", "v3_video_cta_click", { video, at, where: "end_card" }],
    ["event", "v3_video_cta_click", { video, where: "page" }],
  ]);
});
