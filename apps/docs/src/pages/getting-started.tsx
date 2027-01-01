import { defaultLoadout, encodeLoadout } from "loadoutui/loadout";
import { Link } from "react-router";

import { CodeBlock } from "../components/code-block";
import { InlineCode, Page, Section, Text } from "../components/prose";

const exampleCode = encodeLoadout(defaultLoadout("retro"));

export function GettingStartedPage() {
  return (
    <Page
      title="Getting started"
      intro="Install the package, add the styles, and use your first component. It takes a few minutes."
    >
      <Section title="What you need">
        <Text>An app with React 19 and Tailwind CSS 4.</Text>
        <CodeBlock label="Install command" code="npm install loadoutui" />
      </Section>
      <Section title="Add the styles">
        <Text>Import these in your main CSS file, with Tailwind first.</Text>
        <CodeBlock
          label="CSS imports"
          code={`@import "tailwindcss";
@import "loadoutui/styles.css";
@import "loadoutui/fonts/basic.css";`}
        />
        <Text>
          Then give the page the theme's colours and font. Add these classes to{" "}
          <InlineCode>{"<body>"}</InlineCode>.
        </Text>
        <CodeBlock
          label="Body classes"
          code={`<body class="bg-background font-body text-foreground">`}
        />
      </Section>
      <Section title="Use a component">
        <CodeBlock
          label="Component code"
          code={`import { Button } from "@/components/ui/button";

export function SaveButton() {
  return <Button onClick={() => alert("Saved")}>Save changes</Button>;
}`}
        />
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
          . It gives you a code, and this command sets that look up in a Vite or Next.js project. It
          does the first two steps above too.
        </Text>
        <CodeBlock label="Loadout command" code={`npx loadoutui@latest apply ${exampleCode}`} />
        <Text>
          The command shows what it will change, and asks before it starts. Run it again with
          another code to change the look.
        </Text>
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
