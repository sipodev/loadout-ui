import { defineConfig } from "tsdown";

export default defineConfig([
  {
    // Plain data with no React in it, so a server component can read it.
    entry: { themes: "src/themes.ts", loadout: "src/loadout.ts" },
    platform: "neutral",
    dts: true,
    publint: true,
    copy: [{ from: "src/styles", to: "dist" }],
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
