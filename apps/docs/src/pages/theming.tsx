import { themes } from "loadoutui/themes";
import { Button } from "loadoutui";

import { CodeBlock } from "../components/code-block";
import { InlineCode, Page, Section, Text } from "../components/prose";

export function ThemingPage() {
  return (
    <Page
      title="Theming"
      intro="Two attributes on the html element choose the look. Components stay the same."
    >
      <Section title="Choose a theme and palette">
        <Text>
          Set <InlineCode>data-theme</InlineCode> and <InlineCode>data-palette</InlineCode> on{" "}
          <InlineCode>{"<html>"}</InlineCode>, so dialogs and menus get the same look as the page.
          Without them you get Basic in blue.
        </Text>
        <CodeBlock
          label="Theme attributes"
          code={`<html data-theme="retro" data-palette="handheld">`}
        />
        <Text>
          Load the matching font file too, such as{" "}
          <InlineCode>loadoutui/fonts/retro.css</InlineCode>.
        </Text>
      </Section>
      <Section title="All looks">
        <Text>Each theme's first palette is its default.</Text>
        {themes.map((theme) => (
          <div key={theme.id} className="flex flex-col gap-2">
            <h3 className="font-medium">{theme.label}</h3>
            <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {theme.palettes.map((palette) => (
                <li
                  key={palette.id}
                  data-theme={theme.id}
                  data-palette={palette.id}
                  className="flex flex-col items-start gap-3 border-theme rounded-theme border-border bg-background p-4 font-body text-foreground"
                >
                  <span className="text-sm">{palette.label}</span>
                  <Button size="sm">Save changes</Button>
                  <code className="text-xs text-muted-foreground">{palette.id}</code>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Section>
      <Section title="Let people pick a look">
        <Text>
          <InlineCode>setLook</InlineCode> changes the look and remembers it in the browser.{" "}
          <InlineCode>useLook</InlineCode> gives the current one, and{" "}
          <InlineCode>themes</InlineCode> lists them all.
        </Text>
        <CodeBlock
          label="Look picker code"
          code={`import { Select, setLook, useLook } from "loadoutui";
import { themes } from "loadoutui/themes";

export function ThemePicker() {
  const { theme } = useLook();
  return (
    <Select
      aria-label="Theme"
      items={themes.map(({ id, label }) => ({ value: id, label }))}
      value={theme}
      onValueChange={(theme) => setLook({ theme })}
    />
  );
}`}
        />
        <Text>
          Call <InlineCode>restoreLook</InlineCode> before the first render to bring the look back
          on the next visit. You can give it the look for new visitors.
        </Text>
        <CodeBlock
          label="Restore the look code"
          code={`import { restoreLook } from "loadoutui";

restoreLook({ theme: "retro" });
createRoot(root).render(<App />);`}
        />
        <Text>
          If the page shows the wrong colours for a moment while it loads, also add this to the{" "}
          <InlineCode>{"<head>"}</InlineCode>. It runs before anything is drawn.
        </Text>
        <CodeBlock
          label="Early look script"
          code={`<script>
  try {
    Object.assign(
      document.documentElement.dataset,
      JSON.parse(localStorage.getItem("loadoutui-look") || "{}"),
    );
  } catch {}
</script>`}
        />
      </Section>
      <Section title="Ship only the themes you use">
        <CodeBlock
          label="Single theme imports"
          code={`@import "tailwindcss";
@import "loadoutui/core.css";
@import "loadoutui/themes/terminal.css";
@import "loadoutui/fonts/terminal.css";`}
        />
      </Section>
      <Section title="Use the theme in your own code">
        <Text>
          The theme's values are Tailwind classes, so your own layout can follow the active theme
          with classes such as <InlineCode>bg-surface</InlineCode>,{" "}
          <InlineCode>text-muted-foreground</InlineCode>, <InlineCode>rounded-theme</InlineCode> and{" "}
          <InlineCode>shadow-theme</InlineCode>.
        </Text>
      </Section>
      <Section title="Make your own theme">
        <Text>
          Copy one of the theme files, rename its selector to your theme's name and change the
          values. Every theme has to set the same tokens. A palette is a second rule that changes
          only the colours it needs.
        </Text>
        <CodeBlock
          label="Custom theme code"
          code={`[data-theme="ocean"] {
  color-scheme: dark;
  --ui-background: #06202b;
  --ui-foreground: #e3f6f5;
  /* ...and the rest of the tokens */
}

[data-theme="ocean"][data-palette="coral"] {
  --ui-primary: #ff8a73;
}`}
        />
      </Section>
    </Page>
  );
}
