import { expect, test, type Locator, type Page } from "@playwright/test";
import { existsSync } from "node:fs";

async function activate(target: Locator) {
  if (test.info().project.use.hasTouch) await target.tap();
  else await target.click();
}

test.beforeEach(async ({ page }) => {
  // Vercel supplies this script at the edge. It isn't served by next start.
  await page.route("/_vercel/insights/script.js", route => route.fulfill({ contentType: "application/javascript", body: "" }));
  const errors: string[] = [];
  page.on("requestfailed", (request) => errors.push(request.url()));
  page.on("response", (response) => {
    if (response.status() >= 400) errors.push(`${response.status()} ${response.url()}`);
  });
  await page.goto("/");
  await expect(page).toHaveTitle("Kevin Li — Software Engineer & UCF CS Student");
  await expect(page.getByRole("button", { name: "Open Kevin Li’s letter" })).toBeVisible();
  await page.evaluate(() => document.fonts.ready.then(() => undefined));
  expect(errors, "Page load errors").toEqual([]);
});

test.afterEach(async ({ page }) => {
  expect(await page.pageErrors(), "Uncaught browser errors").toEqual([]);
});

test("paper and the opening scene fill the viewport without a second scrollbar", async ({ page }) => {
  const viewport = page.viewportSize()!;
  await expect(page.locator(".stage")).toHaveCSS("transform", "none");
  const stage = await page.locator(".stage").boundingBox();
  const nav = await page.getByRole("navigation").boundingBox();
  expect(stage!.height + nav!.height).toBeCloseTo(viewport.height, 0);
  expect(stage?.y).toBe(nav!.height);
  const paper = await page.locator(".scroll").boundingBox();
  expect(paper?.x).toBe(0);
  expect(paper?.width).toBe(viewport.width);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(viewport.width);
  await expect(page.locator(".mail")).toBeInViewport({ ratio: 1 });
  await expect(page.locator(".scrollhint")).toBeInViewport({ ratio: 1 });
  if (test.info().project.name === "phone") {
    // Keep the 16 Pro Max envelope stable across browser toolbar heights and the old 3:5 breakpoint.
    let fullHeight: number | undefined;
    for (const height of [956, 763, 735, 732]) {
      await page.setViewportSize({ width: 440, height });
      await expect(page.locator(".stage")).toHaveCSS("height", `${height - nav!.height}px`);
      const envelope = (await page.locator(".mail").boundingBox())!;
      fullHeight ??= envelope.height;
      expect(envelope.height).toBeCloseTo(fullHeight, 0);
      expect(envelope.width).toBeGreaterThan(envelope.height);
      expect(envelope.x).toBeGreaterThanOrEqual(20);
      expect(envelope.x + envelope.width).toBeLessThanOrEqual(420);
      expect(envelope.y).toBeGreaterThan(0);
      expect(envelope.y + envelope.height).toBeLessThan((await page.locator(".scrollhint").boundingBox())!.y);
    }
    await frame(page, 0.474);
    const pocket = (await page.locator(".front").boundingBox())!;
    expect(pocket.width / pocket.height).toBeGreaterThan(1.4);
    await frame(page, 0);
    await page.setViewportSize({ width: 568, height: 320 });
    await expect(page.locator(".stage")).toHaveCSS("height", `${320 - nav!.height}px`);
    await expect(page.locator(".mail")).toBeInViewport({ ratio: 1 });
    await expect(page.locator(".scrollhint")).toBeInViewport({ ratio: 1 });
  }
});

test("persistent navigation returns home and opens the standalone pages", async ({ page }) => {
  const nav = page.getByRole("navigation", { name: "Main" });
  await activate(nav.getByRole("button", { name: "Home" }));
  await activate(page.locator(".mail"));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
  await activate(nav.getByRole("button", { name: "Home" }));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await frame(page, ".career");
  await expect(nav).toBeInViewport({ ratio: 1 });
  await activate(nav.getByRole("button", { name: "Home" }));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  for (const path of ["/projects", "/experience"]) {
    await activate(nav.locator(`a[href="${path}"]`));
    await expect(page).toHaveURL(path);
    await expect(nav.locator('[aria-current="page"]')).toHaveAttribute("href", path);
    const sheets = page.locator(".sheets");
    await expect(sheets).toBeVisible();
    await expect(sheets.locator(path === "/projects" ? ".projectRow" : ".fullrole")).toHaveCount(
      path === "/projects" ? 6 : 4,
    );
    await page.goBack();
  }
});

test("stamp leaves an ink mark without opening the letter", async ({ page }) => {
  // Retrying a click on the moving stamp can make Playwright scroll it to the top.
  await expect(page.locator(".stage")).toHaveCSS("transform", "none");
  await expect(page.locator(".stamp")).toBeInViewport({ ratio: 1 });
  await activate(page.locator(".stamp"));
  await expect(page.locator(".inkmark")).toBeVisible({ timeout: 1500 });
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test("archive previews wait until the project section approaches", async ({ page }) => {
  await expect(page.locator(".allwork .peek")).toHaveCount(0);
  const archiveImages = page.locator(".projectRow .thumb img").last();
  expect(await archiveImages.evaluate((image: HTMLImageElement) => image.naturalWidth)).toBe(0);
  await frame(page, ".work");
  if (test.info().project.use.hasTouch) {
    // Hover-only previews must not fetch large images as the user swipes past.
    await expect(page.locator(".allwork .peek")).toHaveCount(0);
    expect(await page.evaluate(() => performance.getEntriesByType("resource")
      .filter(({ name }) => /\/(Crisis-net|Vigil|Flashquest)\./.test(name)))).toEqual([]);
    return;
  }
  await expect(page.locator(".allwork .peek img")).toHaveCount(3);
  await expect
    .poll(() =>
      page
        .locator(".allwork .peek img")
        .evaluateAll((images) => images.every((image) => (image as HTMLImageElement).naturalWidth > 0)),
    )
    .toBe(true);
});

test.describe("iPhone 13 Pro Max viewport", () => {
  test.use({ viewport: { width: 428, height: 746 }, deviceScaleFactor: 3 });
  test("postcards and roles stay settled when scrolling back up", async ({ page }) => {
    test.skip(test.info().project.name !== "phone", "Phone only");
    const postcard = page.locator(".piece").first();
    const role = page.locator(".career .entry").first();
    await frame(page, ".work");
    await expect(postcard).toBeInViewport();
    await expect(postcard).toHaveCSS("transform", "none");
    await frame(page, ".career");
    await expect(role).toBeInViewport();
    await expect(role).toHaveCSS("opacity", "1");

    await frame(page, ".work");
    await expect(role).toHaveCSS("opacity", "1");
    await frame(page, 1);
    await expect(postcard).toHaveCSS("transform", "none");
    await frame(page, ".career");
    expect(await role.evaluate(el => el.getAnimations().length)).toBe(0);
  });

  test("momentum from below the letter cannot skip the closing flap", async ({ page }) => {
    test.skip(test.info().project.name !== "phone", "Phone only");
    await frame(page, 1.5);
    await expect(page.locator(".letter")).toHaveCSS("opacity", "1");
    const angles = await page.evaluate(async () => {
      const flap = document.querySelector(".flap")!;
      const next = () => new Promise<void>(resolve => requestAnimationFrame(() => resolve()));
      // Replay uneven scroll updates without depending on the host's fling velocity.
      document.dispatchEvent(new Event("touchmove"));
      window.dispatchEvent(new Event("scroll"));
      await next();
      window.scrollTo(0, 0);
      const samples = [];
      for (let i = 0; i < 120; i++) {
        await next();
        const m = new DOMMatrix(getComputedStyle(flap).transform);
        const angle = Math.abs(Math.atan2(m.m23, m.m22)) * 180 / Math.PI;
        samples.push(angle);
        if (angle === 0) break;
      }
      return samples;
    });
    expect(angles[0]).toBeGreaterThan(175);
    expect(angles.at(-1)).toBe(0);
    for (let i = 1; i < angles.length; i++) {
      expect(Math.abs(angles[i] - angles[i - 1])).toBeLessThan(22);
    }
  });

  test("a fast swipe shows intermediate poses on both sides of the flip", async ({ page }) => {
    test.skip(test.info().project.name !== "phone", "Phone only");
    await expect(page.locator(".stage")).toHaveCSS("transform", "none");
    // Send a single large movement that would otherwise skip the entire turn.
    const session = await page.context().newCDPSession(page);
    await session.send("Input.dispatchTouchEvent", { type: "touchStart", touchPoints: [{ x: 210, y: 640 }] });
    const poses = await page.evaluateHandle(() => {
      const mail = document.querySelector<HTMLElement>(".mail")!;
      const pocket = document.querySelector<HTMLElement>(".front")!;
      const angles: number[] = [];
      function sample() {
        const front = getComputedStyle(mail).opacity === "1";
        const m = new DOMMatrix(getComputedStyle(front ? mail : pocket).transform);
        const angle = Math.atan2(Math.abs(m.m13), Math.hypot(m.m11, m.m12)) * 180 / Math.PI;
        angles.push(front ? angle : 180 - angle);
        if (angles.at(-1)! < 179 && angles.length < 120) requestAnimationFrame(sample);
      }
      sample();
      return angles;
    });
    await session.send("Input.dispatchTouchEvent", { type: "touchMove", touchPoints: [{ x: 210, y: 415 }] });
    await expect.poll(() => poses.evaluate(angles => angles.at(-1))).toBeGreaterThan(179);
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await session.detach();
    const angles = await poses.jsonValue();
    await poses.dispose();
    expect(angles.some(angle => angle > 5 && angle < 85)).toBe(true);
    expect(angles.some(angle => angle > 95 && angle < 175)).toBe(true);
    for (let i = 1; i < angles.length; i++) {
      expect(Math.abs(angles[i] - angles[i - 1])).toBeLessThan(35);
    }
  });

  test("a swipe interrupts the timed opening and returns to the envelope", async ({ page }) => {
    test.skip(test.info().project.name !== "phone", "Phone only");
    await expect(page.locator(".scroll")).toHaveCSS("background-image", /airmail-paper/);
    await expect(page.locator(".stage")).toHaveCSS("transform", "none");
    await activate(page.locator(".mail"));
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(20);
    const session = await page.context().newCDPSession(page);
    for (let i = 0; i <= 8; i++) {
      await session.send("Input.dispatchTouchEvent", {
        type: i === 0 ? "touchStart" : "touchMove",
        touchPoints: [{ x: 24, y: 100 + i * 65 }],
      });
    }
    await session.send("Input.dispatchTouchEvent", { type: "touchEnd", touchPoints: [] });
    await session.detach();
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
    await expect(page.locator(".mail")).toHaveCSS("opacity", "1");
    await frame(page, ".career");
    await expect(page.locator(".career h2")).toBeInViewport();
    await frame(page, 0);
    await expect(page.locator(".mail")).toBeInViewport({ ratio: 1 });
    await expect(page.locator(".letter")).toHaveCSS("opacity", "0");
  });
});

// Locator clicks would wait until the entrance stops moving, and the front
// button becomes inert midway through the flip.
async function pressCenter(page: Page) {
  const { width, height } = page.viewportSize()!;
  if (test.info().project.use.hasTouch) await page.touchscreen.tap(width / 2, height / 2);
  else await page.mouse.click(width / 2, height / 2);
}

test("a click during delivery opens the letter", async ({ page }) => {
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => {
    const entrance = document.querySelector(".stage")?.getAnimations()[0];
    return entrance && Number(entrance.currentTime) >= 250;
  }, undefined, { timeout: 2500 });
  await pressCenter(page);
  await expect(page.locator(".letter")).toHaveClass(/signed/);
});

test("clicking the envelope again mid-flip still opens the letter", async ({ page }) => {
  await activate(page.locator(".mail"));
  await expect(page.locator(".backmail")).toHaveCSS("opacity", "1");
  await pressCenter(page);
  await expect(page.locator(".letter")).toHaveClass(/signed/);
  await expect(page.locator(".front")).toHaveCSS("opacity", "0");
  await expect(page.locator(".inkmark")).toHaveCount(0);
});

test("clicking the returning envelope lets it finish closing", async ({ page }) => {
  await activate(page.getByRole("button", { name: "Back to the envelope" }));
  await page.waitForFunction(() => document.querySelector<HTMLElement>(".backmail")!.style.opacity === "1");
  await pressCenter(page);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(page.locator(".inkmark")).toHaveCount(0);
  await activate(page.locator(".mail"));
  await expect(page.locator(".letter")).toHaveClass(/signed/);
});

test("return from the footer shows the entire envelope", async ({ page }) => {
  await activate(page.getByRole("button", { name: "Back to the envelope" }));
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
  await expect(page.locator(".mail")).toBeInViewport({ ratio: 1 });
});

test("scrolling anywhere on the page opens the envelope", async ({ page }) => {
  const box = page.viewportSize()!;
  const x = 24;
  const y = box.height * 0.8;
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
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
});

test("open the letter, browse every postcard and return to each print", async ({ page }) => {
  await activate(page.locator(".mail"));
  await expect(page.locator(".letter")).toHaveClass(/signed/);
  await expect
    .poll(() =>
      page.evaluate(() => {
        const intro = document.querySelector<HTMLElement>(".intro")!;
        const stage = document.querySelector<HTMLElement>(".stage")!;
        return Math.abs(window.scrollY - (intro.offsetHeight - stage.offsetHeight));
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
    const opener = page.getByRole("link", { name: "View all " + group });
    await opener.evaluate(async (el) => {
      el.scrollIntoView({ block: "center" });
      await new Promise<void>((resolve) =>
        requestAnimationFrame(() => requestAnimationFrame(() => resolve())),
      );
    });
    await expect(opener).toBeInViewport({ ratio: 0.999 });
    const offset = await page.evaluate(() => window.scrollY);
    await activate(opener);
    const dialog = page.getByRole("dialog", { name: "All " + group });
    await expect(dialog).toBeVisible();
    await expect(dialog).toHaveCSS("transform", "none");
    expect(await dialog.boundingBox()).toEqual({ x: 0, y: 0, ...page.viewportSize() });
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
    await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(offset);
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
    window.scrollTo(
      0,
      typeof target === "number"
        ? target * (element(".intro").offsetHeight - element(".stage").offsetHeight)
        : element(target).offsetTop - 16,
    );
    await new Promise<void>((resolve) => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
  }, target);
}

test("portfolio screenshots @visual", async ({ page }) => {
  // Include offscreen and hidden archive assets in the image integrity check.
  await page.evaluate(async () => {
    await Promise.all(
      Array.from(document.images, async (image) => {
        image.loading = "eager";
        await image.decode();
      }),
    );
  });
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
