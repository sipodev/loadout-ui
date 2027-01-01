import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { playwright } from "@vitest/browser-playwright";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // "@/" is the components package, so every example has the imports it has in someone's own app.
  resolve: { tsconfigPaths: true, dedupe: ["react", "react-dom"] },
  // Includes what the components import. Found late, those would make Vite reload and load React
  // twice. Vite's cache doesn't notice when a component starts using a new Base UI part, so this
  // checks on every start.
  optimizeDeps: {
    force: true,
    entries: ["index.html", "src/**/*.tsx", "../../packages/components/src/**/!(*.test).{ts,tsx}"],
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
