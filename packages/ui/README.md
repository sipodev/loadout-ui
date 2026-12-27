# Loadout UI

Accessible React components with three themes: Basic, Retro game and Terminal. Each theme has five
palettes. Built on [Base UI](https://base-ui.com) and [Tailwind CSS](https://tailwindcss.com).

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

Components: Button, Card, Checkbox, Dialog, Field, Form, Input, Label, Select, Tabs and Textarea.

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

The same list is available in code as `themes`, from `loadoutui/themes`.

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

## Licence

MIT
