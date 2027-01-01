import { defineConfig } from "tsdown";

export default defineConfig([
  {
    // Built together so both use the same copy of what they share.
    entry: { index: "src/index.ts", "hook-form": "src/hook-form.ts" },
    platform: "neutral",
    dts: true,
    publint: true,
    // Components use hooks and events, so React Server Components must treat them as client code.
    banner: { js: '"use client";' },
    copy: [{ from: "src/styles", to: "dist" }],
  },
  {
    // Plain data with no React in it, so a server component can read it.
    entry: { themes: "src/themes.ts", loadout: "src/loadout.ts" },
    platform: "neutral",
    dts: true,
    clean: false,
  },
  {
    // The loadoutui command.
    entry: { cli: "src/cli.ts" },
    platform: "node",
    target: "node20",
    dts: false,
    clean: false,
  },
]);
