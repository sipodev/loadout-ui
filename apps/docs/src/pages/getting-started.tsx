import { CodeBlock, InlineCode, Page, Section, Text } from "../components/prose";

export function GettingStartedPage() {
  return (
    <Page
      title="Getting started"
      intro="React components with three themes and five palettes each. Pick a look at the top of the page to see everything change."
    >
      <Section title="What you need">
        <Text>
          An app with React 19 and Tailwind CSS 4. The package isn't on npm yet, so for now install
          the file that <InlineCode>pnpm pack</InlineCode> makes in{" "}
          <InlineCode>packages/ui</InlineCode>.
        </Text>
        <CodeBlock label="Install command" code="pnpm add ./component-library-0.0.0.tgz" />
      </Section>
      <Section title="Add the styles">
        <Text>Import these in your main CSS file, with Tailwind first.</Text>
        <CodeBlock
          label="CSS imports"
          code={`@import "tailwindcss";
@import "component-library/styles.css";
@import "component-library/fonts/basic.css";`}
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
          code={`import { Button } from "component-library";

export function SaveButton() {
  return <Button onClick={() => alert("Saved")}>Save changes</Button>;
}`}
        />
      </Section>
    </Page>
  );
}
