import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
  testDir: "test/browser",
  forbidOnly: Boolean(process.env.CI),
  use: { ...devices["Desktop Chrome"] },
});
