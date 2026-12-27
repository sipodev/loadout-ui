import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

// Tests run in a real browser because much of this library is CSS: contrast, focus rings and
// theme tokens can't be checked in jsdom.
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Finds every dependency up front. Found late, one would make Vite reload in the middle of a test.
  optimizeDeps: { entries: ["src/**/*.{ts,tsx}", "test/**/*.ts"] },
  test: {
    testTimeout: 5000,
    expect: { poll: { timeout: 1000 } },
    include: ["src/**/*.test.{ts,tsx}", "test/**/*.test.{ts,tsx}"],
    setupFiles: ["./test/setup.ts"],
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      screenshotFailures: false,
      instances: [{ browser: "chromium" }],
    },
  },
});
