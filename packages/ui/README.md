<img src="https://loadout-ui.web.app/logo.svg" alt="" width="64" height="64" />

# Loadout UI

Accessible React components that change their whole look with one attribute. Loadout UI comes with three
themes (Basic, Retro game and Terminal) and five palettes for each. It is built on
[Base UI](https://base-ui.com) and [Tailwind CSS](https://tailwindcss.com).

[Documentation](https://loadout-ui.web.app) | [GitHub](https://github.com/sipodev/loadout-ui)

![The same app in the Basic, Retro game and Terminal themes](https://loadout-ui.web.app/themes.png)

> **Loadout UI is an open demo.** It is published so that you can try it and share feedback. Component
> names, props and styles can change in any release before the full release, 1.0.0.

## Installation

### A new app

```sh
npm create loadoutui@latest my-app
```

You get a project with Vite, TypeScript and Tailwind CSS, a first set of components, example pages and a
menu that changes the theme. It also works with `pnpm create`, `yarn create` and `bun create`, without
`@latest`.

### An app you have

Loadout UI requires React 19, TypeScript and Tailwind CSS 4. Run these in your app's folder:

```sh
npx loadoutui@latest init
npx loadoutui@latest add button field input
```

`init` asks for a theme and sets up the styles, without any components. `add` copies components into
`src/components/ui` and installs the packages they need. Both show what they will change, and ask first.

## Commands

| Command                      | What it does                                                          |
| ---------------------------- | --------------------------------------------------------------------- |
| `npx loadoutui list`         | Shows every component, and the ones you have                          |
| `npx loadoutui diff button`  | Shows how your copy differs from the newest version                   |
| `npx loadoutui update`       | Gets the newest version, and asks before it replaces what you changed |
| `npx loadoutui apply <code>` | Changes the look to a loadout from the customizer                     |
| `npx loadoutui --help`       | Shows all commands and options                                        |

Commit `loadout.json`. It remembers your look and which files the command wrote.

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

The theme and palette are attributes of the page. `init` and `apply` set them, and load the theme's fonts.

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

A new app has a menu that lets people pick a look. In your own app, run `npx loadoutui add use-look select`
and list the themes you offer under `themes` in `loadout.json`, then run `npx loadoutui apply <code>` again.
Use `setLook`, which also remembers it for their next visit. It takes a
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

It installs the fonts, writes `loadout.css` beside your main style sheet, sets the theme on your `<html>`
element and gives your components the icons of the loadout. Run it again with another code to change the
look. To start a new app with it, run `npm create loadoutui@latest my-app -- --loadout <code>`.

## Icons

Components have room for icons from any package of React icons. For example, with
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

Components draw a few icons themselves, such as the tick in a Checkbox. Those come from your loadout's
package, and you can change them in `src/components/ui/icon/icons.tsx`.

## Messages

Put one `<Toaster />` in your app, near the root. Then call `showToast` from anywhere:

```tsx
import { showToast } from "@/components/ui/toast";

showToast({ type: "success", title: "Project saved" });
```

## Form validation

`Form` uses the browser's own validation. For your own rules and messages, `hook-form` connects the fields
to [React Hook Form](https://react-hook-form.com):

```sh
npx loadoutui add hook-form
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

Some controls need a helper from the same folder: spread `selectProps(field)` on a Select,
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
