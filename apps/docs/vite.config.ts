import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Includes what the linked library imports. Found late, those would make Vite reload and load
  // React twice. Vite's cache doesn't notice when the library starts using a new Base UI part, so
  // this checks on every start.
  optimizeDeps: {
    force: true,
    entries: ["index.html", "src/**/*.tsx", "../../packages/ui/dist/*.js"],
  },
  test: {
    include: ["src/**/*.test.tsx"],
    browser: {
      enabled: true,
      headless: true,
      provider: playwright(),
      screenshotFailures: false,
      instances: [{ browser: "chromium" }],
    },
  },
});
