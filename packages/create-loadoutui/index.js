#!/usr/bin/env node
// `pnpm create loadoutui my-app` is the same as `loadoutui create my-app`.
process.argv.splice(2, 0, "create");
await import("loadoutui/cli");
