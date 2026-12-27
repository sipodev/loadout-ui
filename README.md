# Component library

React components with multiple themes, built on [Base UI](https://base-ui.com) and
[Tailwind CSS](https://tailwindcss.com). It ships three themes (Basic, Retro game and Terminal) with
five palettes each.

The library is in early development and isn't published to npm yet. The docs site lists the
components it has so far.

## Work on it

You need Node 22 or later and pnpm.

```sh
pnpm install
pnpm --filter component-library exec playwright install chromium
pnpm dev      # docs site at http://localhost:5173, rebuilds as you edit
pnpm check    # everything CI runs: formatting, lint, build, types and tests
```

| Folder        | What it holds                                                     |
| ------------- | ----------------------------------------------------------------- |
| `packages/ui` | The library                                                       |
| `apps/docs`   | The docs site, which uses the built library the way any app would |

## How theming works

Each theme is one CSS file in `packages/ui/src/styles/themes`, and every theme sets the same `--ui-*`
tokens. `core.css` turns those tokens into Tailwind classes such as `bg-primary` and `rounded-theme`.
Components only use those classes, so they never contain code for a particular theme.

An app picks a look with two attributes:

```html
<html data-theme="retro" data-palette="handheld"></html>
```

## Add a component

1. Create `packages/ui/src/components/<name>/<name>.tsx` and export it from `src/index.ts`. Start from
   the matching Base UI part and use theme classes, not fixed colours.
2. Add `<name>.test.tsx` beside it. Tests run in a real browser. Cover the keyboard, and run axe over
   every look, as `button.test.tsx` does.
3. Add examples to `apps/docs/src/examples/<name>`, a page to `apps/docs/src/pages`, and the page to
   its category in `apps/docs/src/app.tsx`: Basic, or Forms for what is built from basic components.

For something large, such as form state, build on a widely used and maintained package. Give it its own
entry like `src/hook-form.ts`, so apps that don't use it don't have to install it. Write small things
yourself.

## Add a theme or palette

1. Copy a file in `packages/ui/src/styles/themes`, and change the selector and values. For a palette,
   add a second rule with `[data-palette="..."]` that sets only what changes.
2. List it in `packages/ui/src/themes.ts`. For a theme, also import it in `src/styles/index.css` and
   add its fonts to `src/styles/fonts`.

The tests then check that it sets every token and that its contrast meets WCAG AA.
