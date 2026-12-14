import { expect, test, type Locator, type Page } from "@playwright/test";
import { existsSync } from "node:fs";
import { pathToFileURL } from "node:url";

const portfolio = pathToFileURL("airmail-mockup.html").href;

async function activate(target: Locator) {
  if (test.info().project.use.hasTouch) await target.tap();
  else await target.click();
}

test.beforeEach(async ({ page }) => {
  const errors: string[] = [];
  page.on("requestfailed", (request) => errors.push(request.url()));
  page.on("response", (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
  });
  await page.goto(portfolio);
  await expect(page).toHaveTitle("Kevin Li · Airmail portfolio");
  await expect(page.getByRole("button", { name: "Open Kevin Li’s letter" })).toBeVisible();
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  expect(errors, "Page load errors").toEqual([]);
});

test.afterEach(async ({ page }) => {
  expect(await page.pageErrors(), "Uncaught browser errors").toEqual([]);
});

test("stamp leaves an ink mark without opening the letter", async ({ page }) => {
  await activate(page.locator(".stamp"));
  await expect(page.locator(".inkmark")).toBeVisible({ timeout: 1500 });
  await expect(page.locator(".scroll")).toHaveJSProperty("scrollTop", 0);
});

test("return from the footer shows the entire envelope", async ({ page }) => {
  await activate(page.getByRole("button", { name: "Back to the envelope" }));
  await expect(page.locator(".scroll")).toHaveJSProperty("scrollTop", 0);
  await expect(page.locator(".mail")).toBeInViewport({ ratio: 1 });
});

test("scrolling opens the envelope without moving the outer page", async ({ page }) => {
  const scroll = page.locator(".scroll");
  const box = (await scroll.boundingBox())!;
  const x = box.x + box.width / 2;
  const y = box.y + box.height * 0.8;
  if (test.info().project.use.hasTouch) {
    const session = await page.context().newCDPSession(page);
    for (let i = 0; i <= 10; i++) {
      await session.send("Input.dispatchTouchEvent", {
        type: i === 0 ? "touchStart" : "touchMove",
        touchPoints: [{ x, y: y - i * box.height * 0.067 }],
      });
    }
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await session.detach();
  } else {
    await page.mouse.move(x, y);
    await page.mouse.wheel(0, box.height * 0.67);
  }
  await expect(page.locator(".mail")).toHaveCSS("opacity", "0");
  await expect(page.locator(".letter")).toBeVisible();
  await expect(page.locator(".letter")).toHaveCSS("opacity", "1");
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test("open the letter, browse every postcard and return to each print", async ({ page }) => {
  await activate(page.locator(".mail"));
  await expect(page.locator(".letter")).toHaveClass(/signed/);
  await expect
    .poll(() =>
      page.evaluate(() => {
        const intro = document.querySelector<HTMLElement>(".intro")!;
        const stage = document.querySelector<HTMLElement>(".stage")!;
        return Math.abs(
          document.querySelector(".scroll")!.scrollTop - (intro.offsetHeight - stage.offsetHeight),
        );
      }),
    )
    .toBeLessThan(2);
  await activate(page.getByRole("button", { name: "My projects" }));
  await expect(page.getByRole("heading", { name: "Project postcards" })).toBeInViewport();
  for (const name of ["Rescuebot", "Mimir", "Fleurish"]) {
    const print = page.locator(".print").filter({ hasText: name });
    await activate(print);
    await expect(print).toHaveAttribute("aria-expanded", "true");
    const details = page.locator("#inside");
    await expect(details.getByRole("heading")).toHaveText(name);
    await expect(details).toBeInViewport({ ratio: 0.98 });
    if (name === "Fleurish") {
      await expect(details.getByAltText("Discovery feed")).toBeVisible();
      await activate(details.getByRole("button", { name: /Next screen/ }));
      await expect(details.getByAltText("Leaderboard")).toBeVisible();
      await expect(details.getByAltText("Discovery feed")).toHaveCount(0);
    }
    if (name === "Mimir") await page.keyboard.press("Escape");
    else await activate(details.getByRole("button", { name: "Close project" }));
    await expect(details).toBeHidden();
    await expect(print).toBeFocused();
    await expect(print).toBeInViewport();
  }
});

test("role hover includes whitespace, skips company names and isolates each role", async ({ page }) => {
  test.skip(!!test.info().project.use.hasTouch, "Touch has no persistent hover");
  const entries = page.locator(".entry");
  await expect(entries).toHaveCount(4);
  for (const entry of await entries.all()) {
    const button = entry.locator(".roleDetail");
    const ring = button.locator(".stat path");
    await entry.locator("h3").hover();
    await expect(ring).toHaveCSS("stroke-dashoffset", "1px");
    await button.locator("small").hover();
    await expect(ring).toHaveCSS("stroke-dashoffset", "0px");
    const box = (await button.boundingBox())!;
    const summary = (await button.locator(".stat").boundingBox())!;
    await page.mouse.move(box.x + box.width - 12, summary.y - 3);
    await expect(button).toHaveAttribute("aria-expanded", "false");
    await expect(page.locator(".roleDetail:hover")).toHaveCount(1);
    await expect(button.locator(".stat")).toHaveCSS("color", "rgb(172, 35, 88)");
    await expect
      .poll(() =>
        page
          .locator(".stat path")
          .evaluateAll(
            (paths) =>
              paths.filter((path) => parseFloat(getComputedStyle(path).strokeDashoffset) === 0).length,
          ),
      )
      .toBe(1);
  }
});

test("all four roles expand and collapse independently", async ({ page }) => {
  const buttons = page.locator(".roleDetail");
  await expect(buttons).toHaveCount(4);
  for (const button of await buttons.all()) {
    const note = page.locator("#" + (await button.getAttribute("aria-controls")));
    await activate(button);
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await expect(note).toHaveCSS("opacity", "1");
    await expect(page.locator(".extra:visible")).toHaveCount(1);
    await activate(button);
    await expect(note).toBeHidden();
  }
});

test("archives preserve position and return focus after Escape or Back", async ({ page }) => {
  for (const group of ["projects", "experience"]) {
    const opener = page.getByRole("button", { name: "View all " + group });
    await opener.scrollIntoViewIfNeeded();
    const offset = await page.locator(".scroll").evaluate((el) => el.scrollTop);
    await activate(opener);
    const dialog = page.getByRole("dialog", { name: "All " + group });
    await expect(dialog).toBeVisible();
    await expect(dialog.locator("article:visible")).toHaveCount(group === "projects" ? 6 : 4);
    const back = dialog.getByRole("button", { name: "Back to portfolio" });
    await expect(back.first()).toBeFocused();
    await page.keyboard.press("Shift+Tab");
    await expect(back.last()).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(back.first()).toBeFocused();
    if (group === "projects") await page.keyboard.press("Escape");
    else await activate(back.first());
    await expect(dialog).toBeHidden();
    await expect(opener).toBeFocused();
    await expect(page.locator(".scroll")).toHaveJSProperty("scrollTop", offset);
  }
});

test("reduced motion keeps the letter and navigation usable", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await activate(page.locator(".mail"));
  await expect(page.locator(".letter")).toBeInViewport();
  await activate(page.getByRole("button", { name: "My projects" }));
  await expect(page.locator(".work h2")).toBeInViewport();
  await expect.poll(() => page.evaluate(() => document.getAnimations().length)).toBe(0);
});

// Scroll the real viewport to deterministic positions for photos of a scroll-driven transition.
async function frame(page: Page, target: number | ".work" | ".career") {
  await page.locator(".scroll").evaluate(async (view, target) => {
    const element = (selector: string) => view.querySelector<HTMLElement>(selector)!;
    view.scrollTop =
      typeof target === "number"
        ? target * (element(".intro").offsetHeight - element(".stage").offsetHeight)
        : element(target).offsetTop - 16;
    await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
  }, target);
}

test("portfolio screenshots @visual", async ({ page }) => {
  const missing = await page.evaluate(() =>
    Array.from(document.images)
      .filter((i) => !i.naturalWidth)
      .map((i) => i.src),
  );
  expect(missing).toEqual([]);
  for (const [name, position] of [
    ["envelope", 0],
    ["opening", 0.474],
    ["letter", 1],
    ["postcards", ".work"],
    ["experience", ".career"],
  ] as const) {
    await test.step(name, async () => {
      await frame(page, position);
      const file = name + ".png";
      await expect.soft(page).toHaveScreenshot(file);
      const path = test.info().snapshotPath(file);
      if (existsSync(path)) await test.info().attach(name + " baseline", { path, contentType: "image/png" });
    });
  }
});
