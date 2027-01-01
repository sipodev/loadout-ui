import { themes } from "loadoutui/themes";
import { Button } from "@/components/ui/button";

import { CodeBlock } from "../components/code-block";
import { Commands } from "../components/commands";
import { InlineCode, Page, Section, Text } from "../components/prose";

export function ThemingPage() {
  return (
    <Page
      title="Theming"
      intro="Attributes on the html element choose the look. Components stay the same."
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
          Every palette works in light and dark, and starts in the mode that suits it. To choose one
          yourself, also set <InlineCode>data-mode</InlineCode> to <InlineCode>light</InlineCode> or{" "}
          <InlineCode>dark</InlineCode>.
        </Text>
        <CodeBlock
          label="Mode attribute"
          code={`<html data-theme="basic" data-palette="blue" data-mode="dark">`}
        />
        <Text>
          The <InlineCode>init</InlineCode> and <InlineCode>apply</InlineCode> commands set these
          for you, and load the theme's fonts.
        </Text>
      </Section>
      <Section title="All looks">
        <Text>Each theme's first palette is its default.</Text>
        {themes.map((theme) => (
          <div key={theme.id} className="flex flex-col gap-2">
            <h3 className="font-medium">{theme.label}</h3>
            <ul className="flex flex-col gap-3">
              {theme.palettes.map((palette) => (
                <li key={palette.id} className="grid gap-3 sm:grid-cols-2">
                  {(["light", "dark"] as const).map((mode) => (
                    <div
                      key={mode}
                      data-theme={theme.id}
                      data-palette={palette.id}
                      data-mode={mode}
                      className="flex flex-col items-start gap-3 rounded-theme border-theme border-border bg-background p-4 font-body text-foreground"
                    >
                      <span className="text-sm">
                        {palette.label}, {mode}
                      </span>
                      <Button size="sm">Save changes</Button>
                      <code className="text-xs text-muted-foreground">{palette.id}</code>
                    </div>
                  ))}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </Section>
      <Section title="Let people pick a look">
        <Text>A new app has a menu for this. In your own app, start with the hook.</Text>
        <Commands
          label="hook command"
          start="run"
          rest="loadoutui@latest add use-look select switch"
        />
        <Text>
          Then list the themes your app offers under <InlineCode>themes</InlineCode> in{" "}
          <InlineCode>loadout.json</InlineCode>, such as <InlineCode>["basic", "retro"]</InlineCode>
          , and run <InlineCode>npx loadoutui apply</InlineCode> with your code again. That adds
          their styles and fonts.
        </Text>
        <Text>
          <InlineCode>setLook</InlineCode> changes the look and remembers it in the browser.{" "}
          <InlineCode>useLook</InlineCode> gives the current one, and{" "}
          <InlineCode>themes</InlineCode> lists them all. What you leave out of{" "}
          <InlineCode>setLook</InlineCode> stays the same.
        </Text>
        <CodeBlock
          label="Look picker code"
          code={`import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { setLook, useLook } from "@/hooks/use-look";
import { themes } from "loadoutui/themes";

export function ThemePicker() {
  const { theme, mode } = useLook();
  return (
    <>
      <Select
        aria-label="Theme"
        items={themes.map(({ id, label }) => ({ value: id, label }))}
        value={theme}
        onValueChange={(theme) => setLook({ theme })}
      />
      <Switch
        checked={mode === "dark"}
        onCheckedChange={(dark) => setLook({ mode: dark ? "dark" : "light" })}
      >
        Dark mode
      </Switch>
    </>
  );
}`}
        />
        <Text>
          Call <InlineCode>restoreLook</InlineCode> before the first render to bring the look back
          on the next visit. You can give it the look for new visitors.
        </Text>
        <CodeBlock
          label="Restore the look code"
          code={`import { restoreLook } from "@/hooks/use-look";

restoreLook({ theme: "retro" });
createRoot(root).render(<App />);`}
        />
        <Text>To follow the visitor's device until they choose, read its setting.</Text>
        <CodeBlock
          label="Follow the device code"
          code={`const { matches: dark } = matchMedia("(prefers-color-scheme: dark)");
restoreLook({ theme: "basic", mode: dark ? "dark" : "light" });`}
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
          Copy a theme file from <InlineCode>node_modules/loadoutui/dist/styles/themes</InlineCode>{" "}
          into your project, rename its selector to your theme's name and change the values. Every
          theme has to set the same tokens. A palette is a second rule that changes only the colours
          it needs. Add <InlineCode>[data-mode="light"]</InlineCode> or{" "}
          <InlineCode>[data-mode="dark"]</InlineCode> to a rule to give it the other mode.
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
}

[data-theme="ocean"][data-mode="light"] {
  color-scheme: light;
  --ui-background: #eefafa;
  --ui-foreground: #06202b;
}`}
        />
      </Section>
    </Page>
  );
}
