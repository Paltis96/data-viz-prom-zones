// Browser tests. `npm test` builds the app, serves it and runs tests/ against it
// in a desktop and a phone viewport.
//   First time:  npx playwright install chromium
//   CHROME=/path/to/chrome npm test   uses an installed Chrome instead
import { defineConfig, devices } from "@playwright/test";

const PORT = 4173;
const launchOptions = {
  // lets headless Chrome draw the WebGL map without a GPU
  args: ["--enable-unsafe-swiftshader"],
  ...(process.env.CHROME ? { executablePath: process.env.CHROME } : {}),
};

export default defineConfig({
  testDir: "./tests",
  outputDir: "./test-results",
  timeout: 60_000,
  expect: { timeout: 15_000 },
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [["list"]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    launchOptions,
    trace: "retain-on-failure",
    screenshot: "only-on-failure",
  },
  projects: [
    { name: "desktop", use: { ...devices["Desktop Chrome"] } },
    { name: "mobile", use: { ...devices["Pixel 7"] } },
  ],
  webServer: {
    command: `npm run build && npm run preview -- --port ${PORT} --strictPort`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
});
