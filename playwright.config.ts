import { defineConfig, devices } from "@playwright/test";
import { existsSync, readFileSync } from "node:fs";

const testEnv = Object.fromEntries(readFileSync("scripts/test.env", "utf8").split("\n").filter((l) => l && !l.startsWith("#")).map((l) => l.split(/=(.*)/s).slice(0, 2)));

const PORT = Number(process.env.PORT ?? 3200);
// A second server in OS mode (as on robokalam.com): families go to Robokalam OS, schools and Kalamites
// use the website's portals. The OS address is a closed local port, so nothing leaves this machine.
const OS_PORT = PORT + 1;
const OS_FAKE = "http://127.0.0.1:9";
export default defineConfig({
  testDir: "tests",
  globalSetup: "./tests/global-setup.ts",
  timeout: 30_000,
  expect: { timeout: 10_000 },
  fullyParallel: true,
  reporter: [["list"]],
  use: {
    baseURL: `http://localhost:${PORT}`,
    launchOptions: process.env.CHROME_PATH || existsSync("/opt/pw-browsers/chromium") ? { executablePath: process.env.CHROME_PATH ?? "/opt/pw-browsers/chromium" } : {},
  },
  projects: [
    { name: "logic", testMatch: /logic\/.*\.spec\.ts/ },
    { name: "mobile", testMatch: /e2e\/.*\.spec\.ts/, use: { ...devices["Pixel 7"], browserName: "chromium" } },
    { name: "desktop", testMatch: /e2e\/.*\.spec\.ts/, use: { viewport: { width: 1440, height: 900 } } },
    { name: "osmode", testMatch: /osmode\/.*\.spec\.ts/, use: { baseURL: `http://localhost:${OS_PORT}`, viewport: { width: 1280, height: 900 } } },
  ],
  webServer: [
    { command: `npx next start -p ${PORT}`, port: PORT, reuseExistingServer: true, env: testEnv },
    { command: `npx next start -p ${OS_PORT}`, port: OS_PORT, reuseExistingServer: true, env: { ...testEnv, OS_URL: OS_FAKE, OS_API_KEY: "" } },
  ],
});
