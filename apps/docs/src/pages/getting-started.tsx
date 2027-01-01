import { defaultLoadout, encodeLoadout } from "loadoutui/loadout";
import { Link } from "react-router";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { CodeBlock } from "../components/code-block";
import { Commands } from "../components/commands";
import { InlineCode, Page, Section, Text } from "../components/prose";

const exampleCode = encodeLoadout(defaultLoadout("retro"));

const commands = [
  { command: "list", use: "Shows every component, and the ones you have" },
  { command: "diff button", use: "Shows how your button differs from the newest one" },
  { command: "update", use: "Gets the newest version of all you have" },
  { command: "update button", use: "Gets the newest version of one" },
  { command: "add --all", use: "Adds every component" },
];

function CommandsTable() {
  return (
    <Table aria-label="Commands">
      <TableHeader>
        <TableRow>
          <TableHead>Command</TableHead>
          <TableHead>What it does</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        {commands.map(({ command, use }) => (
          <TableRow key={command}>
            <TableHead scope="row">
              <code className="font-mono whitespace-nowrap">npx loadoutui {command}</code>
            </TableHead>
            <TableCell>{use}</TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  );
}

export function GettingStartedPage() {
  return (
    <Page
      title="Getting started"
      intro="Start a new app, or equip the one you have. Components become files in your project, so you can change them."
    >
      <Section title="Start a new app">
        <Text>
          This makes a project with Vite, TypeScript and Tailwind CSS. It has a first set of
          components, example pages and a menu that changes the theme.
        </Text>
        <Commands label="starter command" start="create" rest="my-app" />
      </Section>
      <Section title="Equip an app you have">
        <Text>
          Your app needs React 19, TypeScript and Tailwind CSS 4. Run this in its folder. It asks
          for a theme and sets up the styles, without any components.
        </Text>
        <Commands label="set up command" start="run" rest="loadoutui@latest init" />
        <Text>Then add the components you need, one or several at a time.</Text>
        <Commands label="equip command" start="run" rest="loadoutui@latest add button card" />
        <Text>
          They land in <InlineCode>src/components/ui</InlineCode>, and the packages they need are
          installed. Each command shows what it will change, and asks before it starts.
        </Text>
      </Section>
      <Section title="Use a component">
        <CodeBlock
          label="Component code"
          code={`import { Button } from "@/components/ui/button";

export function SaveButton() {
  return <Button onClick={() => alert("Saved")}>Save changes</Button>;
}`}
        />
        <Text>
          If your project has no <InlineCode>@/</InlineCode> shortcut, import it by its place, such
          as <InlineCode>./components/ui/button</InlineCode>.
        </Text>
      </Section>
      <Section title="Change and update components">
        <Text>
          The files are yours, so open one and change what you like. A newer version never replaces
          your changes without asking.
        </Text>
        <CommandsTable />
      </Section>
      <Section title="Start from a loadout">
        <Text>
          Pick fonts, colours, icons and corners in the{" "}
          <Link
            to="/customizer"
            className="rounded-theme-sm underline underline-offset-4 focus-ring"
          >
            customizer
          </Link>
          . It gives you a code, and this command sets that look up in a Vite or Next.js project.
        </Text>
        <Commands
          label="loadout command"
          start="run"
          rest={`loadoutui@latest apply ${exampleCode}`}
        />
        <Text>Run it again with another code to change the look.</Text>
      </Section>
      <Section title="Move from 0.8">
        <Text>
          Up to 0.8, components came from the package itself. An app can stay on 0.8.0. To move it,
          commit your work first, and then:
        </Text>
        <ol className="flex max-w-prose list-decimal flex-col gap-2 pl-5 leading-relaxed">
          <li>
            Run <InlineCode>npx loadoutui@latest init</InlineCode>, or{" "}
            <InlineCode>apply</InlineCode> with your loadout's code.
          </li>
          <li>Add every component your app uses.</li>
          <li>
            Change imports from <InlineCode>"loadoutui"</InlineCode> to the component's folder, such
            as <InlineCode>"@/components/ui/button"</InlineCode>. The type check finds them all.
          </li>
          <li>
            For <InlineCode>setLook</InlineCode>, <InlineCode>useLook</InlineCode> and{" "}
            <InlineCode>restoreLook</InlineCode>, add <InlineCode>use-look</InlineCode> and import
            them from <InlineCode>"@/hooks/use-look"</InlineCode>.
          </li>
          <li>
            Delete <InlineCode>loadout.tsx</InlineCode> if you have one. Components have your
            loadout's icons now.
          </li>
        </ol>
      </Section>
      <Section title="Work with AI tools">
        <Text>
          Loadout UI has a skill that teaches AI tools such as Claude Code, Cursor and Codex its
          components, forms and themes. Add it to your project with one command.
        </Text>
        <CodeBlock label="Skill command" code="npx skills add sipodev/loadout-ui" />
        <Text>
          The package contains the same skill. To use the one that matches your installed version,
          run this instead, and again after you update.
        </Text>
        <CodeBlock label="Skill sync command" code="npx skills sync" />
      </Section>
    </Page>
  );
}
