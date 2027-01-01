import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import { Tab, Tabs, TabsList, TabsPanel } from "@/components/ui/tabs";
import {
  fonts,
  fontsOf,
  iconPackages,
  type Loadout,
  loadoutAttributes,
  loadoutStyleSheet,
} from "loadoutui/loadout";
import { Check, Copy } from "lucide-react";
import { Link } from "react-router";

import { CodeBlock } from "../components/code-block";
import { useCopy } from "../components/use-copy";

const managers = { npm: "npm install", pnpm: "pnpm add", yarn: "yarn add", bun: "bun add" };

const iconPackageOf = ({ icons }: Loadout) =>
  iconPackages.find(({ id }) => id === icons) ?? iconPackages[0];

const runners = { npm: "npx", pnpm: "pnpm dlx", yarn: "yarn dlx", bun: "bunx" };

/** The top of a project's main style sheet. */
export const cssOf = (loadout: Loadout, code: string) =>
  `/* Loadout ${code} */\n@import "tailwindcss";\n${loadoutStyleSheet(loadout)}`;

const htmlOf = (loadout: Loadout) =>
  `<html${Object.entries(loadoutAttributes(loadout))
    .map(([name, value]) => ` ${name}="${value}"`)
    .join("")}>`;

/** How to use the loadout in a project. */
export function TakeHome({
  loadout,
  code,
  open,
  onOpenChange,
}: {
  loadout: Loadout;
  code: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  const icons = iconPackageOf(loadout);
  const packages = ["loadoutui", ...fontsOf(loadout).map((id) => fonts[id].package), icons.package];
  const link = new URL(`/customizer?custom=${code}`, window.location.href).href;
  const steps: { title: string; content: ReactNode }[] = [
    {
      title: "Install the library, the fonts and the icons",
      content: <Commands label="install command" commands={managers} rest={packages.join(" ")} />,
    },
    {
      title: "Replace your main style sheet's imports with this CSS",
      content: <CopyText text={cssOf(loadout, code)} label="Copy the CSS" done="CSS copied" />,
    },
    {
      title: "Set the theme on the html element",
      content: <CodeBlock label="HTML" code={htmlOf(loadout)} />,
    },
    {
      title: `Give the components their ${icons.label} icons`,
      content: (
        <p className="text-sm">
          The{" "}
          <Link to="/docs/icons" className="focus-ring underline underline-offset-4">
            Icons page
          </Link>{" "}
          shows how, with Lucide as the example.
        </p>
      ),
    },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogTitle>Use this loadout in your project</DialogTitle>
        <DialogDescription>
          Your project needs React 19 and Tailwind CSS 4. Run this in its folder.
        </DialogDescription>
        <div className="mt-4">
          <Commands label="command" commands={runners} rest={`loadoutui@latest apply ${code}`} />
        </div>
        <p className="mt-3 text-sm">
          It installs the library, the fonts and the icons, and sets up your style sheet. First it
          shows what it will change, and asks. It knows Vite and Next.js projects.
        </p>
        <details className="mt-5">
          <summary className="w-fit cursor-pointer rounded-theme-sm font-medium focus-ring">
            Set it up by hand
          </summary>
          <ol className="mt-4 flex list-decimal flex-col gap-5 pl-5">
            {steps.map(({ title, content }) => (
              <li key={title} className="font-medium">
                {title}
                <div className="mt-2 font-normal">{content}</div>
              </li>
            ))}
          </ol>
        </details>
        <DialogFooter>
          <CopyText text={link} label="Copy link to this loadout" done="Link copied" />
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

/** The same command for each package manager. */
function Commands({
  label,
  commands,
  rest,
}: {
  label: string;
  commands: Record<string, string>;
  rest: string;
}) {
  return (
    <Tabs defaultValue="npm">
      <TabsList aria-label="Package manager">
        {Object.keys(commands).map((name) => (
          <Tab key={name} value={name}>
            {name}
          </Tab>
        ))}
      </TabsList>
      {Object.entries(commands).map(([name, command]) => (
        <TabsPanel key={name} value={name}>
          <CodeBlock label={`${name} ${label}`} code={`${command} ${rest}`} />
        </TabsPanel>
      ))}
    </Tabs>
  );
}

function CopyText({ text, label, done }: { text: string; label: string; done: string }) {
  const { copied, copy } = useCopy(text);
  return (
    <Button variant="secondary" size="sm" onClick={copy}>
      {copied ? <Check /> : <Copy />}
      <span aria-live="polite">{copied ? done : label}</span>
    </Button>
  );
}
