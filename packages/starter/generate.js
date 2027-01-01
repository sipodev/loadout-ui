// Makes the project that `loadoutui create` gives people, in app, to run and test it here.
// Change it in packages/ui/template.
import { rmSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { execFileSync } from "node:child_process";

const folder = fileURLToPath(new URL(".", import.meta.url));
const command = fileURLToPath(new URL("../ui/dist/cli.mjs", import.meta.url));

rmSync(new URL("app", import.meta.url), { recursive: true, force: true });
execFileSync("node", [command, "create", "app", "--yes", "--no-install"], {
  cwd: folder,
  stdio: ["ignore", "ignore", "inherit"],
});
