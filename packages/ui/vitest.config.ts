import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

// Tests run in a real browser because much of this library is CSS: contrast, focus rings and
// theme tokens can't be checked in jsdom.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Finds every dependency before each run. Found late, one would make Vite reload in the middle of
  // a test, and Vite's cache doesn't notice when a component starts using a new Base UI part.
  optimizeDeps: { force: true, entries: ["src/**/*.{ts,tsx}", "test/**/*.ts"] },
  test: {
    testTimeout: 5000,
    expect: { poll: { timeout: 1000 } },
    projects: [
      {
        extends: true,
        test: {
          name: "browser",
          include: ["src/**/*.test.{ts,tsx}", "test/**/*.test.{ts,tsx}"],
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
