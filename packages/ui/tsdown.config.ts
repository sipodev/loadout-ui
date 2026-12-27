import { defineConfig } from "tsdown";

export default defineConfig([
  {
    entry: { index: "src/index.ts" },
    platform: "neutral",
    dts: true,
    publint: true,
    // Components use hooks and events, so React Server Components must treat them as client code.
    banner: { js: '"use client";' },
    copy: [{ from: "src/styles", to: "dist" }],
  },
  {
    // Plain data with no React in it, so a server component can read it.
    entry: { themes: "src/themes.ts" },
    platform: "neutral",
    dts: true,
    clean: false,
  },
]);
