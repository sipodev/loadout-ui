<img src="https://loadout-ui.web.app/logo.svg" alt="" width="64" height="64" />

# Loadout UI

Accessible React components that change their whole look with one attribute. Loadout UI comes with three
themes (Basic, Retro game and Terminal) and five palettes for each. It is built on
[Base UI](https://base-ui.com) and [Tailwind CSS](https://tailwindcss.com).

[Documentation](https://loadout-ui.web.app) | [GitHub](https://github.com/sipodev/loadout-ui)

![The same app in the Basic, Retro game and Terminal themes](https://loadout-ui.web.app/themes.png)

> **Loadout UI is an open demo.** It is published so that you can try it and share feedback. Component
> names, props and styles can change in any release before the full release, 1.0.0. If you use it in a
> project, install an exact version.

## Installation

Loadout UI requires React 19 and Tailwind CSS 4.

```sh
npm install --save-exact loadoutui
```

Import the styles in your main CSS file, after Tailwind:

```css
@import "tailwindcss";
@import "loadoutui/styles.css";
@import "loadoutui/fonts/basic.css";
```

Apply the theme's colours and font to the page:

```html
<body class="bg-background font-body text-foreground"></body>
```

## Usage

```tsx
import { Button } from "@/components/ui/button";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

export function ProjectName() {
  return (
    <>
      <Field label="Project name" description="Shown to everyone on your team.">
        <Input />
      </Field>
      <Button>Save changes</Button>
    </>
  );
}
```

The components are Accordion, Badge, Button, Calendar, Card, Checkbox, Combobox, DatePicker, Dialog, Field, Form,
Heading, IconButton, Input, Item, Label, Menu, Pagination, Popover, Progress, RadioGroup, ScrollArea, Select, Switch,
Table, Tabs, Textarea, Toast and Tooltip.

## Themes

Set the theme and palette on the page, and import that theme's fonts, such as
`loadoutui/fonts/retro.css`.

```html
<html data-theme="retro" data-palette="handheld"></html>
```

Every palette works in light and dark. Without `data-mode="light"` or `data-mode="dark"`, a palette uses
the mode that suits it: Basic is light, Terminal is dark, and Retro game has both.

| Theme      | Palettes, default first                             |
| ---------- | --------------------------------------------------- |
| `basic`    | `blue`, `amber`, `cyan`, `emerald`, `indigo`        |
| `retro`    | `console`, `handheld`, `overworld`, `cga`, `arcade` |
| `terminal` | `amber`, `green`, `white`, `plasma`, `dos`          |

To let people pick a look, use `setLook`, which also remembers it for their next visit. It takes a
`theme`, a `palette` and a `mode`, and what you leave out stays the same:

```tsx
import { Select } from "@/components/ui/select";
import { setLook, useLook } from "@/hooks/use-look";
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
}
```

Call `restoreLook()` before your first render to bring the saved look back.

## Loadouts

In the [customizer](https://loadout-ui.web.app/customizer) you pick a theme, fonts, colours, icons, corners
and a text size, and get a 10-character code for them. This sets the look up in a Vite or Next.js project
with Tailwind CSS 4:

```sh
npx loadoutui@latest apply <code>
```

It installs what the look needs, writes `loadout.css` and `loadout.tsx` beside your main style sheet, and
sets the theme on your `<html>` element. It shows every change and asks before it starts. Run it again with
another code to change the look. `npx loadoutui --help` lists the options.

## Icons

Loadout UI works with any package of React icons and installs none itself. For example, with
[Lucide](https://lucide.dev):

```tsx
import { Button, IconButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Mail, Plus, Settings } from "lucide-react";

<Button>
  <Plus />
  Add task
</Button>
<IconButton aria-label="Settings">
  <Settings />
</IconButton>
<Input type="email" aria-label="Email" start={<Mail />} />
```

To replace the icons that components draw themselves, such as the tick in a Checkbox, put
`<IconProvider icons={{ check: Check, close: X }}>` around your app. The names are `check`, `minus`,
`close`, `alert`, `chevronDown` and `calendar`.

## Messages

Put one `<Toaster />` in your app, near the root. Then call `showToast` from anywhere:

```tsx
import { showToast } from "@/components/ui/toast";

showToast({ type: "success", title: "Project saved" });
```

## Form validation

`Form` uses the browser's own validation. For your own rules and messages, `loadoutui/hook-form`
connects the fields to [React Hook Form](https://react-hook-form.com), which you install yourself:

```sh
npm install react-hook-form
```

```tsx
import { FormSubmit } from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { HookForm, HookFormField } from "@/components/ui/hook-form";
import { useForm } from "react-hook-form";

export function NameForm() {
  const form = useForm({ defaultValues: { name: "" } });
  return (
    <HookForm form={form} onSubmit={(values) => console.log(values)}>
      <HookFormField control={form.control} name="name" label="Name">
        {(field) => <Input {...field} />}
      </HookFormField>
      <FormSubmit>Save</FormSubmit>
    </HookForm>
  );
}
```

Some controls need a helper from `loadoutui/hook-form`: spread `selectProps(field)` on a Select,
`comboboxProps(field)` on a Combobox, `datePickerProps(field)` on a DatePicker, `checkboxProps(field)` on a
Checkbox, `radioGroupProps(field)` on a RadioGroup and `switchProps(field)` on a Switch.

## Work with AI tools

A skill teaches AI tools such as Claude Code, Cursor and Codex how to use the components, forms and
themes. Add it to your project with [skills](https://github.com/vercel-labs/skills):

```sh
npx skills add sipodev/loadout-ui
```

The package contains the same skill. `npx skills sync` adds the one that matches your installed version.

## License

MIT
