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
> names, props and styles can change in any release before the full release, 1.0.0. If you use it in a
> project, install an exact version.

## Features

- **Three themes, fifteen palettes, light and dark.** Basic, Retro game and Terminal each have five
  palettes, and every palette has both modes. Switch at any time without changing a component.
- **Accessible by default.** Components support keyboards and screen readers. Automated tests check
  every palette against WCAG AA contrast.
- **Your icons.** Buttons, inputs, menus, tabs and selects have room for icons from any React package,
  such as Lucide.
- **Forms included.** Use the browser's own validation, or connect React Hook Form for your own rules.
- **Typed.** Written in TypeScript, with types for every component and prop.
- **Yours to adjust.** Themes are plain CSS variables, and components accept Tailwind classes.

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

To change the look, set the theme and palette on the page and import that theme's fonts:

```html
<html data-theme="retro" data-palette="handheld"></html>
```

Every palette works in light and dark. Without `data-mode="light"` or `data-mode="dark"`, a palette uses
the mode that suits it: Basic is light, Terminal is dark, and Retro game has both.

Or pick a look in the [customizer](https://loadout-ui.web.app/customizer) and set it up in a Vite or Next.js
project with the code it gives you:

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
