import type { ReactNode } from "react";
import {
  Button,
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
  Tab,
  Tabs,
  TabsList,
  TabsPanel,
} from "loadoutui";
import { fonts, fontsOf, iconPackages, type Loadout, loadoutVariables } from "loadoutui/loadout";
import { Check, Copy } from "lucide-react";
import { Link } from "react-router";

import { CodeBlock } from "../components/code-block";
import { useCopy } from "../components/use-copy";

const managers = { npm: "npm install", pnpm: "pnpm add", yarn: "yarn add", bun: "bun add" };

const iconPackageOf = ({ icons }: Loadout) =>
  iconPackages.find(({ id }) => id === icons) ?? iconPackages[0];

/** A style sheet with the theme, the fonts and everything the loadout changes. */
export function cssOf(loadout: Loadout, code: string): string {
  const { theme, textSize } = loadout;
  const fontImports = fontsOf(loadout).flatMap((id) =>
    fonts[id].weights.map((weight) => `@import "${fonts[id].package}/${weight}.css";`),
  );
  const variables = Object.entries(loadoutVariables(loadout)).map(
    ([name, value]) => `  ${name}: ${value};`,
  );
  return `/* Loadout ${code} */
@import "tailwindcss";
@import "loadoutui/core.css";
@import "loadoutui/themes/${theme}.css";
${fontImports.join("\n")}

:root[data-theme="${theme}"] {
${textSize === 100 ? "" : `  font-size: ${textSize}%;\n`}${variables.join("\n")}
}
`;
}

function htmlOf({ theme, palette, mode }: Loadout): string {
  // A custom palette is in the style sheet, on top of the theme's first palette.
  const paletteAttribute = palette === "custom" ? "" : ` data-palette="${palette}"`;
  return `<html data-theme="${theme}"${paletteAttribute} data-mode="${mode}">`;
}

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
      content: (
        <Tabs defaultValue="npm">
          <TabsList aria-label="Package manager">
            {Object.keys(managers).map((name) => (
              <Tab key={name} value={name}>
                {name}
              </Tab>
            ))}
          </TabsList>
          {Object.entries(managers).map(([name, command]) => (
            <TabsPanel key={name} value={name}>
              <CodeBlock label={`${name} command`} code={`${command} ${packages.join(" ")}`} />
            </TabsPanel>
          ))}
        </Tabs>
      ),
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
          Your project needs React and Tailwind CSS 4. Then it takes four steps.
        </DialogDescription>
        <ol className="mt-5 flex list-decimal flex-col gap-5 pl-5">
          {steps.map(({ title, content }) => (
            <li key={title} className="font-medium">
              {title}
              <div className="mt-2 font-normal">{content}</div>
            </li>
          ))}
        </ol>
        <DialogFooter>
          <CopyText text={link} label="Copy link to this loadout" done="Link copied" />
        </DialogFooter>
      </DialogContent>
    </Dialog>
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
