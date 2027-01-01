<h1>
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="apps/docs/public/logo-name-dark.svg" />
    <img src="apps/docs/public/logo-name-light.svg" alt="Loadout UI" height="64" />
  </picture>
</h1>

Accessible React components that change their whole look with one attribute. Built on
[Base UI](https://base-ui.com) and [Tailwind CSS](https://tailwindcss.com).

[![npm](https://img.shields.io/npm/v/loadoutui)](https://www.npmjs.com/package/loadoutui)
[![CI](https://github.com/sipodev/loadout-ui/actions/workflows/ci.yml/badge.svg)](https://github.com/sipodev/loadout-ui/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/npm/l/loadoutui)](LICENSE)

[Documentation](https://loadout-ui.web.app) | [npm](https://www.npmjs.com/package/loadoutui) |
[Contributing](CONTRIBUTING.md)

![The same app in the Basic, Retro game and Terminal themes](apps/docs/public/themes.png)

> [!IMPORTANT]
> **Loadout UI is an open demo.** It is published so that you can try it and share feedback. Component
> names, props and styles can change in any release before the full release, 1.0.0.

## Features

- **Three themes, fifteen palettes, light and dark.** Basic, Retro game and Terminal each have five
  palettes, and every palette has both modes. Switch at any time without changing a component.
- **Yours to change.** Equip only the components you need. Each one becomes a file in your project.
- **Accessible by default.** Components support keyboards and screen readers. Automated tests check
  every palette against WCAG AA contrast.
- **Your icons.** Buttons, inputs, menus, tabs and selects have room for icons from any React package,
  such as Lucide.
- **Forms included.** Use the browser's own validation, or connect React Hook Form for your own rules.
- **Typed.** Written in TypeScript, with types for every component and prop.
- **Plain styles.** Themes are CSS variables, and components accept Tailwind classes.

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

| Command                      | What it does                                                          |
| ---------------------------- | --------------------------------------------------------------------- |
| `npx loadoutui list`         | Shows every component, and the ones you have                          |
| `npx loadoutui diff button`  | Shows how your copy differs from the newest version                   |
| `npx loadoutui update`       | Gets the newest version, and asks before it replaces what you changed |
| `npx loadoutui apply <code>` | Changes the look to a loadout from the customizer                     |
| `npx loadoutui --help`       | Shows all commands and options                                        |

Commit `loadout.json`. It remembers your look and which files the command wrote.

Does your app use 0.8 or older, where components came from the package? The
[guide](https://loadout-ui.web.app/docs#move-from-0-8) shows how to move it.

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

The theme and palette are attributes of the page:

```html
<html data-theme="retro" data-palette="handheld"></html>
```

Every palette works in light and dark. Without `data-mode="light"` or `data-mode="dark"`, a palette uses
the mode that suits it: Basic is light, Terminal is dark, and Retro game has both.

To change the whole look, pick it in the [customizer](https://loadout-ui.web.app/customizer) and run the
command it gives you:

```sh
npx loadoutui@latest apply <code>
```

The [package README](packages/ui/README.md) covers theme pickers, messages and form validation.

## Components

| Category      | Components                                                                                  |
| ------------- | ------------------------------------------------------------------------------------------- |
| Actions       | Button, IconButton, Menu                                                                    |
| Form controls | Checkbox, Combobox, Date picker, Field, Input, Label, Radio group, Select, Switch, Textarea |
| Forms         | Form, and HookForm for [React Hook Form](https://react-hook-form.com)                       |
| Layout        | Accordion, Card, Heading, Scroll area, Tabs                                                 |
| Data          | Calendar, Item, Pagination, Table                                                           |
| Status        | Badge, Progress                                                                             |
| Over the page | Dialog, Popover, Toast, Tooltip                                                             |

The [documentation](https://loadout-ui.web.app) has live examples, code and props for each of them. For a
complete app, see [`examples/game-backlog`](examples/game-backlog).

## Work with AI tools

A skill teaches AI tools such as Claude Code, Cursor and Codex how to use the components, forms and
themes. Add it to your project with [skills](https://github.com/vercel-labs/skills):

```sh
npx skills add sipodev/loadout-ui
```

The package contains the same skill. `npx skills sync` adds the one that matches your installed version.

## Project status

Loadout UI is in active development. Until 1.0.0:

- A new middle number, such as 0.4.0, can contain breaking changes.
- A new last number, such as 0.3.1, contains only fixes.

From 1.0.0 on, releases will follow [semantic versioning](https://semver.org).

## Contributing

Bug reports, ideas and pull requests are welcome. Please
[open an issue](https://github.com/sipodev/loadout-ui/issues) before you start on a larger change.
[CONTRIBUTING.md](CONTRIBUTING.md) explains how to set up the project and add a component or theme.

## License

[MIT](LICENSE)
