# Contributing to Loadout UI

Thank you for helping. Loadout UI is an open demo until version 1.0.0, so feedback on names, props and
behaviour is as useful as code.

- **Found a bug or have an idea?** [Open an issue](https://github.com/sipodev/loadout-ui/issues). For a
  bug, include the version, the theme and the steps that show it.
- **Want to change something?** For anything larger than a small fix, open an issue first so we can agree
  on the approach. Run `pnpm check` before you open a pull request, and open it against `standby`.

## Set up

You need Node 22 or later and [pnpm](https://pnpm.io).

```sh
pnpm install
pnpm --filter docs exec playwright install chromium
pnpm dev      # docs site at http://localhost:5173, rebuilds as you edit
pnpm check    # everything CI runs: formatting, lint, build, types and tests
```

| Folder                      | What it holds                                                               |
| --------------------------- | --------------------------------------------------------------------------- |
| `packages/components`       | The components, as `loadoutui add` copies them into a project               |
| `packages/ui`               | The npm package `loadoutui`: the styles, the command and the starter        |
| `packages/starter`          | Makes the starter project, to run and test it                               |
| `packages/create-loadoutui` | The npm package behind `npm create loadoutui`, which starts that command    |
| `apps/docs`                 | The docs site, where `@/` is `packages/components/src`                      |
| `examples/game-backlog`     | A small app that uses `loadoutui` from npm, not the code in this repository |

`pnpm --filter starter dev` shows the starter project. Change it in `packages/ui/template`.

To try the command in another project, run `pnpm build` and then
`node <this folder>/packages/ui/dist/cli.mjs add button` there.

Start the example with `pnpm --filter game-backlog dev`, at http://localhost:5174. After a release, move
it to the new version to try that out.

## How theming works

Each theme is one CSS file in `packages/ui/src/styles/themes`, and every theme sets the same `--ui-*`
tokens. `core.css` turns those tokens into Tailwind classes such as `bg-primary` and `rounded-theme`.
Components only use those classes, so they never contain code for a particular theme.

An app picks a look with attributes:

```html
<html data-theme="retro" data-palette="handheld" data-mode="dark"></html>
```

Without `data-mode`, a palette shows its own mode, which `themes.ts` lists.

## Add a component

1. Create `packages/components/src/components/ui/<name>/<name>.tsx`, and an `index.ts` beside it that exports
   it. Start from the matching Base UI part and use theme classes, not fixed colours. Import other files by
   their relative path. The command finds everything a component needs from its imports.
2. Add `<name>.test.tsx` beside it. Tests run in a real browser. Cover the keyboard, and run axe over
   every look, as `button.test.tsx` does.
3. Add examples to `apps/docs/src/examples/<name>`, a page to `apps/docs/src/pages`, and the page to
   its category in `apps/docs/src/navigation.tsx`: Basic, or Forms for what is built from basic components.
   Add its description, headings and other names there too, which is what the search looks through.

4. Describe it in the skill for AI tools, in `packages/ui/skills/loadout-ui/references/components.md`. A test
   fails while something the library exports is missing there. Also update the skill when you rename or
   change a prop.

Draw icons inside a component with `<Icon name="..." />`, so they come from the app's loadout. Don't import an
icon package in `packages/components`.

For something large, such as form state, build on a widely used and maintained package, and list it in
`packages/components/package.json`. The command installs it only with the components that import it. Write
small things yourself.

## Add a theme or palette

1. Copy a file in `packages/ui/src/styles/themes`, and change the selector and values. For a palette,
   add a second rule with `[data-palette="..."]` that sets only what changes.
2. Give it its other mode in one more rule, with `[data-mode="light"]` or `[data-mode="dark"]` at the end
   of its selector.
3. List it in `packages/ui/src/themes.ts` with its own mode. For a theme, also import it in `src/styles/index.css` and
   add what it offers to `src/loadout/options.ts`.

The tests then check that it sets every token and that its contrast meets WCAG AA in both modes.

## For maintainers

### Branches

- `standby` collects finished work. Every pull request goes here first. CI runs the same checks as on
  `main`, and nothing is sent to Firebase.
- `main` is what is live. Merging to it updates the docs site.

To move work from `standby` to `main`:

1. Try it on your computer: `git fetch`, `git switch standby`, `git pull`, `pnpm install`, `pnpm dev`.
2. Open a pull request from `standby` to `main`. It gets a preview link of the docs site.
3. Merge it with a merge commit, not a squash, and keep the `standby` branch.

### Release a version

1. Raise `version` in `packages/ui/package.json`, and move that through `standby` to `main`. Until 1.0,
   raise the middle number for new components or a change that breaks existing code, and the last number
   for fixes. Run `pnpm build` and `pnpm --filter docs measure` too, so the docs site shows the
   components' current download sizes.
2. On an up-to-date `main`, run `npm login`, then `pnpm publish` in `packages/ui`. It builds first.

`create-loadoutui` always starts the newest `loadoutui`. Publish it, with `pnpm publish` in
`packages/create-loadoutui`, only when something in that folder changes.

A published version can't be replaced, so a mistake needs a new version.

### The docs site

The docs site is on Firebase Hosting, in the project named in `.firebaserc`. Every merge to `main` updates
it, and every pull request to `main` gets its own preview link.

GitHub signs in as the service account `github-deploy`, with its key in the secret
`FIREBASE_SERVICE_ACCOUNT_LOADOUT_UI`. To replace the key, create a new JSON key under
[Service accounts](https://console.cloud.google.com/iam-admin/serviceaccounts?project=loadout-ui), paste it
into the secret, and delete the old key.
