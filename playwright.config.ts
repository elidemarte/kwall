import { defineConfig } from "@playwright/test";

const PORT = 3210;

/**
 * Layout checks in a real browser (`npm run test:layout`, after `npm run build`).
 * Uses the installed Google Chrome, which GitHub's Ubuntu runners also have, so
 * there is no separate browser to download.
 */
export default defineConfig({
  testDir: "tests/layout",
  outputDir: "test-results",
  fullyParallel: true,
  workers: 4,
  timeout: 60_000,
  reporter: "list",
  use: {
    baseURL: `http://localhost:${PORT}`,
    channel: "chrome",
    contextOptions: { reducedMotion: "reduce" },
  },
  webServer: {
    command: `npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    // A server left over from an earlier build would serve pages without their styles.
    reuseExistingServer: false,
  },
});
