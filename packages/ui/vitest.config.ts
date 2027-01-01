import tailwindcss from "@tailwindcss/vite";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

// The themes are tested in a real browser, because jsdom can't work out their colours.
export default defineConfig({
  plugins: [tailwindcss()],
  test: {
    testTimeout: 5000,
    expect: { poll: { timeout: 1000 } },
    projects: [
      {
        extends: true,
        test: {
          name: "browser",
          include: ["src/**/*.test.ts", "test/**/*.test.ts"],
          exclude: ["src/cli/**"],
          setupFiles: ["./test/setup.ts"],
          browser: {
            enabled: true,
            headless: true,
            provider: playwright(),
            screenshotFailures: false,
            instances: [{ browser: "chromium" }],
          },
        },
      },
      {
        // The command reads and writes files.
        extends: true,
        test: { name: "node", include: ["src/cli/**/*.test.ts"], environment: "node" },
      },
    ],
  },
});
