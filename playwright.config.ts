import { defineConfig } from "@playwright/test";

const baseURL = "http://127.0.0.1:3147";

export default defineConfig({
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1 --port 3147",
    url: baseURL,
  },
  testDir: "./tests/ui",
  workers: 3,
  timeout: 45_000,
  forbidOnly: true,
  updateSnapshots: "none",
  snapshotPathTemplate: "{testDir}/snapshots/{platform}/{projectName}/{arg}{ext}",
  expect: {
    toHaveScreenshot: { animations: "disabled", scale: "css", maxDiffPixels: 40, threshold: 0.12 },
  },
  reporter: [["list"], ["html", { open: "never" }]],
  use: {
    baseURL,
    browserName: "chromium",
    deviceScaleFactor: 1,
    locale: "en-US",
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  projects: [
    { name: "desktop", use: { viewport: { width: 1366, height: 768 } } },
    { name: "tablet", use: { viewport: { width: 768, height: 1024 }, hasTouch: true, isMobile: true } },
    { name: "phone", use: { viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true } },
  ],
});
