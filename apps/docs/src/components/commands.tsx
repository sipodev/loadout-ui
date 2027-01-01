import { useSyncExternalStore } from "react";
import { Tab, Tabs, TabsList, TabsPanel } from "@/components/ui/tabs";

import { CodeBlock } from "./code-block";

const managers = ["npm", "pnpm", "yarn", "bun"] as const;
type Manager = (typeof managers)[number];

/** What each package manager calls the same thing. */
const starts = {
  add: { npm: "npm install", pnpm: "pnpm add", yarn: "yarn add", bun: "bun add" },
  run: { npm: "npx", pnpm: "pnpm dlx", yarn: "yarn dlx", bun: "bunx" },
  create: {
    npm: "npm create loadoutui@latest",
    pnpm: "pnpm create loadoutui",
    yarn: "yarn create loadoutui",
    bun: "bun create loadoutui",
  },
};

const storageKey = "loadoutui-docs-manager";
const listeners = new Set<() => void>();
let current: Manager | undefined;

function readManager(): Manager {
  if (current) return current;
  try {
    const saved = localStorage.getItem(storageKey);
    return managers.find((name) => name === saved) ?? "npm";
  } catch {
    // Storage is turned off.
    return "npm";
  }
}

function pickManager(manager: Manager) {
  current = manager;
  try {
    localStorage.setItem(storageKey, manager);
  } catch {
    // Storage is turned off. The choice then lasts until the page reloads.
  }
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

/** The same command for each package manager. The whole site remembers which one someone uses. */
export function Commands({
  label,
  start,
  rest,
}: {
  label: string;
  start: keyof typeof starts;
  /** What comes after the package manager's own words. */
  rest: string;
}) {
  const manager = useSyncExternalStore(subscribe, readManager);
  return (
    <Tabs
      value={manager}
      onValueChange={(value: Manager) => pickManager(value)}
      className="min-w-0"
    >
      <TabsList aria-label="Package manager">
        {managers.map((name) => (
          <Tab key={name} value={name}>
            {name}
          </Tab>
        ))}
      </TabsList>
      {managers.map((name) => (
        <TabsPanel key={name} value={name}>
          <CodeBlock
            label={`${name} ${label}`}
            // npm keeps options for itself unless they come after two dashes.
            code={`${starts[start][name]} ${start === "create" && name === "npm" ? rest.replace(" --", " -- --") : rest}`}
          />
        </TabsPanel>
      ))}
    </Tabs>
  );
}
