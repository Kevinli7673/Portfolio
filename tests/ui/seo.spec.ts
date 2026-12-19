import { expect, test } from "@playwright/test";

const origin = "https://kevli.dev";
const pages = [
  { path: "/", heading: "Kevin Li — Software Engineer & UCF CS Student" },
  { path: "/projects", heading: "Projects" },
  { path: "/experience", heading: "Experience" },
];

// Verify the initial HTML, before the client can add or replace any content.
test.use({ javaScriptEnabled: false });
test.beforeEach(({}, testInfo) => {
  test.skip(testInfo.project.name !== "desktop", "Search metadata is shared across viewports");
});

test("each public page has its own canonical URL and social preview", async ({ page }) => {
  for (const { path, heading } of pages) {
    const response = await page.goto(path);
    expect(response?.status()).toBe(200);
    const canonical = path === "/" ? origin : origin + path;
    const title = path === "/" ? heading : heading + " | Kevin Li";
    await expect(page).toHaveTitle(title);
    await expect(page.locator("h1")).toHaveText(heading);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", canonical);
    await expect(page.locator('link[rel="icon"][type="image/svg+xml"]')).toHaveAttribute("href", "/balloon.svg");
    await expect(page.locator('link[rel="icon"][type="image/png"]')).toHaveAttribute("href", "/balloon.png");
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", /Kevin Li/);
    await expect(page.locator('meta[name="robots"][content*="noindex"]')).toHaveCount(0);
    await expect(page.locator('meta[property="og:url"]')).toHaveAttribute("content", canonical);
    await expect(page.locator('meta[property="og:title"]')).toHaveAttribute("content", title);
    await expect(page.locator('meta[property="og:image:width"]')).toHaveAttribute("content", "1200");
    await expect(page.locator('meta[property="og:image:height"]')).toHaveAttribute("content", "630");
    await expect(page.locator('meta[property="og:image:type"]')).toHaveAttribute("content", "image/png");
    await expect(page.locator('meta[property="og:image:alt"]')).toHaveAttribute(
      "content",
      "Kevin Li — Software Engineer. CS @ UCF.",
    );
    await expect(page.locator('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
    for (const selector of ['[property="og:image"]', '[name="twitter:image"]']) {
      await expect(page.locator("meta" + selector)).toHaveAttribute("content", origin + "/opengraph-image");
    }
  }
});

test("the home page serves the letter, profile, and crawlable archive links", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator(".letter")).toBeVisible();
  await expect(page.locator(".letter")).toHaveCSS("opacity", "1");
  await expect(page.locator(".letter")).toContainText("I study computer science at UCF");
  await expect(page.locator(".work")).toContainText("Rescuebot");
  await expect(page.locator(".career")).toContainText("Knight Hacks");
  for (const { path } of pages.slice(1)) {
    await expect(page.locator(`nav a[href="${path}"]`)).toBeVisible();
    await expect(page.locator(`a[data-book][href="${path}"]`)).toBeVisible();
  }
  const json = await page.locator('script[type="application/ld+json"]').allTextContents();
  expect(json.map((value) => JSON.parse(value))).toEqual(
    expect.arrayContaining([
      expect.objectContaining({
        "@type": "ProfilePage",
        url: origin + "/",
        mainEntity: expect.objectContaining({ "@type": "Person", name: "Kevin Li", url: origin + "/" }),
      }),
      expect.objectContaining({ "@type": "WebSite", url: origin + "/" }),
    ]),
  );
});

test("search verification, sitemap, previews and résumé remain accessible", async ({ request }) => {
  const token = "google46d32c228f9e7693.html";
  const verification = await request.get("/" + token);
  expect((await verification.text()).trim()).toBe("google-site-verification: " + token);
  const robots = await (await request.get("/robots.txt")).text();
  expect(robots).toContain("Allow: /");
  expect(robots).toContain("Sitemap: " + origin + "/sitemap.xml");
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const { path } of pages) expect(sitemap).toContain(`<loc>${origin}${path}</loc>`);
  for (const [path, type] of [
    ["/balloon.svg", "image/svg+xml"],
    ["/balloon.png", "image/png"],
    ["/opengraph-image", "image/png"],
    ["/resume.pdf", "application/pdf"],
  ]) {
    const response = await request.get(path);
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain(type);
  }
});
