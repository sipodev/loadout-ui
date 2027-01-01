---
name: loadout-ui
description: Build and style React interfaces with Loadout UI, whose loadoutui command copies components into a project. Use when a project has loadout.json or depends on loadoutui, or when someone asks to install it, add, change or update its components, build a form with it, or set up its themes, palettes, dark mode or icons.
---

# Loadout UI

React 19 components with three themes, built on Base UI and Tailwind CSS 4. From version 0.9.0 the
`loadoutui` command copies each component into the project, usually in `src/components/ui/<name>`, and the
package itself holds only the styles. Loadout UI is not shadcn/ui: don't use its command, and expect
different props.

## Before you write code

1. Read `loadout.json`. `folders` says where the components are, `themes` which themes the app can show, and
   `files` which components it has. If there is no such file but the app imports from `"loadoutui"`, it uses
   0.8 or older: see [Move from 0.8](#move-from-08).
2. Open the component's file before you use it. It is the project's own code, and someone may have changed it.
   If it differs from this skill, follow the file.
3. Use the project's way to import, such as `@/components/ui/button`. The examples here use `@/` for `src`.
4. Read the reference for the task:
   - [references/components.md](references/components.md): every component, its props and an example
   - [references/forms.md](references/forms.md): forms, validation and server errors
   - [references/theming.md](references/theming.md): themes, palettes, dark mode, theme pickers, own colours

## Commands

Run these in the app's folder. They ask before they change anything. In a terminal that can't answer, add
`--yes` once the person agrees.

| Command                                       | What it does                                             |
| --------------------------------------------- | -------------------------------------------------------- |
| `npm create loadoutui@latest <folder>`        | Starts a new app with components and example pages       |
| `npx loadoutui@latest init [code]`            | Sets up the styles in a React app with Tailwind CSS 4    |
| `npx loadoutui@latest add button date-picker` | Copies components, what they need and their packages     |
| `npx loadoutui list`                          | Shows every component, and the ones the project has      |
| `npx loadoutui@latest diff [components]`      | Shows how they differ from the newest version            |
| `npx loadoutui@latest update [components]`    | Gets the newest version, except of files someone changed |
| `npx loadoutui@latest apply <code>`           | Changes the look                                         |

Names are in lower case with dashes, such as `radio-group`. `use-look` is the hook for theme pickers, and
`hook-form` connects forms to React Hook Form.

Put one `<Toaster />` near the root of the app if it shows messages.

## Rules

- **Add a component with the command, not by hand.** Only `loadoutui/themes`, the list of themes, and
  `loadoutui/loadout` are imported from the package. Don't import from `dist`.
- **Change a component in its file** when the whole app needs it different. For one place, use its props and
  `className`. Don't use `--overwrite` unless the person agrees to lose their changes.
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
- **Use the app's icon package.** Pass icons as children, or as `start` and `end` on an Input. They get the
  right size by themselves.
- **Use one primary button per view.** Use `secondary` or `ghost` for the rest, and `destructive` for
  actions that delete.
- **Buttons don't submit by default.** Use `FormSubmit` in a `Form`, or `type="submit"` in a plain form.
- **Components are client code.** In Next.js the command adds `"use client"` to them. Add it to your own file
  when it uses state, passes event handlers or calls `showToast`.

## Check your work

Run the app's type check, because props are fully typed. Then look at the result in light and dark, and in
every theme the app offers.

## Move from 0.8

Up to 0.8, components were imported from `"loadoutui"`. To move an app:

1. Run `npx loadoutui@latest init`, or `apply` with the code in `loadout.css` if the app has that file.
2. Add every component the app imports. Names match, such as `RadioGroup` from `radio-group`. `IconButton` and
   `ButtonLink` are in `button`, `showToast` and `Toaster` in `toast`, and `IconProvider` in `icon`.
3. Change `from "loadoutui"` to each component's folder, and `from "loadoutui/hook-form"` to `hook-form`.
4. For `setLook`, `useLook` and `restoreLook`, add `use-look` and import from the hooks folder.
5. Delete `loadout.tsx` and the `<Loadout>` around the app, if they are there.
6. Run the type check. It finds imports that are left.
