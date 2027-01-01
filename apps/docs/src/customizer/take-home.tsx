import type { ReactNode } from "react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  fonts,
  fontsOf,
  type Loadout,
  loadoutAttributes,
  loadoutStyleSheet,
} from "loadoutui/loadout";
import { Check, Copy } from "lucide-react";

import { CodeBlock } from "../components/code-block";
import { Commands } from "../components/commands";
import { useCopy } from "../components/use-copy";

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
  const packages = ["loadoutui", ...fontsOf(loadout).map((id) => fonts[id].package)];
  const link = new URL(`/customizer?custom=${code}`, window.location.href).href;
  const steps: { title: string; content: ReactNode }[] = [
    {
      title: "Install the styles and the fonts",
      content: <Commands label="install command" start="add" rest={packages.join(" ")} />,
    },
    {
      title: "Replace your main style sheet's imports with this CSS",
      content: <CopyText text={cssOf(loadout, code)} label="Copy the CSS" done="CSS copied" />,
    },
    {
      title: "Set the theme on the html element",
      content: <CodeBlock label="HTML" code={htmlOf(loadout)} />,
    },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-xl">
        <DialogTitle>Use this loadout in your project</DialogTitle>
        <DialogDescription>
          Equip a project you have, or start a new one with this look.
        </DialogDescription>
        <section aria-labelledby="existing" className="mt-4 flex flex-col gap-2">
          <h3 id="existing" className="font-medium">
            In your project
          </h3>
          <Commands label="command" start="run" rest={`loadoutui@latest apply ${code}`} />
          <p className="text-sm">
            It sets up the styles and fonts in a project with React 19 and Tailwind CSS 4. First it
            shows what it will change, and asks. Components you add later get these icons.
          </p>
        </section>
        <section aria-labelledby="new" className="mt-5 flex flex-col gap-2">
          <h3 id="new" className="font-medium">
            In a new app
          </h3>
          <Commands label="starter command" start="create" rest={`my-app --loadout ${code}`} />
          <p className="text-sm">It comes with a first set of components and example pages.</p>
        </section>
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

function CopyText({ text, label, done }: { text: string; label: string; done: string }) {
  const { copied, copy } = useCopy(text);
  return (
    <Button variant="secondary" size="sm" onClick={copy}>
      {copied ? <Check /> : <Copy />}
      <span aria-live="polite">{copied ? done : label}</span>
    </Button>
  );
}
