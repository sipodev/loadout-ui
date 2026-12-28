# Loadout UI

Accessible React components with three themes: Basic, Retro game and Terminal. Each theme has five
palettes. Built on [Base UI](https://base-ui.com) and [Tailwind CSS](https://tailwindcss.com).

See every component, with examples, at [loadout-ui.web.app](https://loadout-ui.web.app).

This is an early version, so names and props may still change between releases.

## Install

You need React 19 and Tailwind CSS 4.

```sh
npm install loadoutui
```

Import the styles in your main CSS file, after Tailwind:

```css
@import "tailwindcss";
@import "loadoutui/styles.css";
@import "loadoutui/fonts/basic.css";
```

Then give the page the theme's colours and font:

```html
<body class="bg-background font-body text-foreground"></body>
```

## Use

```tsx
import { Button, Field, Input } from "loadoutui";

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

Components: Button, Card, Checkbox, Dialog, Field, Form, Heading, Input, Label, Menu, RadioGroup, Select,
Switch, Tabs, Textarea, Toast and Tooltip.

## Pick a look

Set the theme and palette on the page, and import that theme's fonts, such as
`loadoutui/fonts/retro.css`.

```html
<html data-theme="retro" data-palette="handheld"></html>
```

| Theme      | Palettes, default first                             |
| ---------- | --------------------------------------------------- |
| `basic`    | `blue`, `amber`, `cyan`, `emerald`, `indigo`        |
| `retro`    | `console`, `handheld`, `overworld`, `cga`, `arcade` |
| `terminal` | `amber`, `green`, `white`, `plasma`, `dos`          |

To let people pick a look, use `setLook`, which also remembers it for their next visit:

```tsx
import { Select, setLook, useLook } from "loadoutui";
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

## Show a message

Put one `<Toaster />` in your app, near the root. Then call `showToast` from anywhere:

```tsx
import { showToast } from "loadoutui";

showToast({ type: "success", title: "Project saved" });
```

## Forms with your own rules

`Form` uses the browser's own validation. For your own rules and messages, `loadoutui/hook-form`
connects the fields to [React Hook Form](https://react-hook-form.com), which you install yourself:

```sh
npm install react-hook-form
```

```tsx
import { FormSubmit, Input } from "loadoutui";
import { HookForm, HookFormField } from "loadoutui/hook-form";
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
`checkboxProps(field)` on a Checkbox, `radioGroupProps(field)` on a RadioGroup and `switchProps(field)`
on a Switch.

## Licence

MIT
