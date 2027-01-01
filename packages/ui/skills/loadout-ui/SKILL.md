---
name: loadout-ui
description: Build and style React interfaces with Loadout UI, the npm package loadoutui. Use when a project depends on loadoutui, or when someone asks to install it, add or change its components, build a form with it, or set up its themes, palettes, dark mode or icons.
---

# Loadout UI

React 19 components with three themes, built on Base UI and Tailwind CSS 4. Loadout UI is not shadcn/ui:
components come from the `loadoutui` package, and some have different props from the ones you may expect.

## Before you write code

1. Read `version` in `node_modules/loadoutui/package.json`. Before 1.0.0, names and props can change in
   any release, so the installed version is what counts. If this skill and the types in
   `node_modules/loadoutui/dist/index.d.ts` differ, follow the types.
2. Look at the app's main CSS file and `<html>` element to see which theme it uses.
3. Read the reference for the task:
   - [references/components.md](references/components.md): every component, its props and an example
   - [references/forms.md](references/forms.md): forms, validation and server errors
   - [references/theming.md](references/theming.md): themes, palettes, dark mode, theme pickers, own colours

## Install

The app needs React 19 and Tailwind CSS 4 already working.

```sh
npm install --save-exact loadoutui
```

In the main CSS file, with Tailwind first:

```css
@import "tailwindcss";
@import "loadoutui/styles.css";
@import "loadoutui/fonts/basic.css";
```

On the page, choose the look and apply its colours and font:

```html
<html lang="en" data-theme="basic" data-palette="blue">
  <body class="bg-background font-body text-foreground"></body>
</html>
```

Import the font file of every theme the app can show. Put `<Toaster />` near the root of the app if it
shows messages.

## Rules

- **Import components from `loadoutui`.** The other entries are `loadoutui/hook-form` for React Hook Form
  and `loadoutui/themes` for the list of themes. Don't import from `dist` or copy component code.
- **Use theme classes, not fixed colours.** Write `bg-surface`, `text-muted-foreground`, `border-border`
  and `rounded-theme`, not `bg-white`, `text-gray-500` or `rounded-lg`. Fixed values break in the other
  themes and in dark mode. Don't add `dark:` classes for colours, because the theme classes already change.
- **Choose a look with `variant` and `size` first.** Use `className` for layout, such as width and margin.
- **Give every control a name.** Put form controls in a `Field` with a `label`. Checkbox and Switch take
  their label as children. Anything without visible text, such as `IconButton`, needs `aria-label`.
- **Change the element with `render`, not `asChild`:**
  `<DialogTrigger render={<Button />}>Open</DialogTrigger>`. For a link that looks like a button, use
  `ButtonLink`, with `render={<Link to="/settings" />}` for a router's link.
- **Select, Combobox and RadioGroup take an `items` array** of `{ value, label }`. They have no option components.
- **Dates are text** such as `"2027-01-31"` in Calendar and DatePicker, not `Date` objects.
- **Bring your own icons.** The package includes none for you to use. Use the app's icon package and pass
  icons as children, or as `start` and `end` on an Input. They get the right size by themselves.
- **Use one primary button per view.** Use `secondary` or `ghost` for the rest, and `destructive` for
  actions that delete.
- **Buttons don't submit by default.** Use `FormSubmit` in a `Form`, or `type="submit"` in a plain form.
- **Components are client code.** They already contain `"use client"`. In Next.js, add it to your own file
  when it uses state, passes event handlers or calls `showToast`.

## Check your work

Run the app's type check, because props are fully typed. Then look at the result in light and dark, and in
every theme the app offers.
