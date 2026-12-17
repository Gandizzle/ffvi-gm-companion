import { defineConfig } from "@playwright/test";
import { existsSync } from "node:fs";
const baseURL = "http://127.0.0.1:4174/ffvi-gm-companion/";
export default defineConfig({
  testDir: "tests",
  testMatch: "*.spec.ts",
  use: {
    baseURL,
    launchOptions: {
      executablePath:
        process.env.CHROMIUM_PATH ||
        (existsSync("/usr/bin/chromium") ? "/usr/bin/chromium" : undefined),
    },
  },
  webServer: {
    command:
      "npm run preview -- --host 127.0.0.1 --port 4174 --strictPort --bypass-lock",
    url: baseURL,
  },
  timeout: 20000,
  expect: { timeout: 4000 },
});
