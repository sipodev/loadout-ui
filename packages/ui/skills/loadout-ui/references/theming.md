# Theming

Attributes choose the look, and components stay the same. Set them on `<html>`, so that dialogs, menus and
messages, which open outside your layout, get the same look.

```html
<html data-theme="retro" data-palette="handheld" data-mode="dark"></html>
```

| `data-theme` | `data-palette`, default first                       | Font file                      |
| ------------ | --------------------------------------------------- | ------------------------------ |
| `basic`      | `blue`, `amber`, `cyan`, `emerald`, `indigo`        | `loadoutui/fonts/basic.css`    |
| `retro`      | `console`, `handheld`, `overworld`, `cga`, `arcade` | `loadoutui/fonts/retro.css`    |
| `terminal`   | `amber`, `green`, `white`, `plasma`, `dos`          | `loadoutui/fonts/terminal.css` |

`data-mode` is `light` or `dark`, and every palette has both. Without it, a palette shows its own mode: Basic
is light, Terminal is dark, and in Retro game `handheld` and `overworld` are light and the rest are dark.

## Apply a loadout code

A 10-character code from https://loadout-ui.web.app/customizer stands for a theme, colours, fonts, icons,
corners and a text size. In a Vite or Next.js project with Tailwind CSS 4, run this in the app's folder
(version 0.7.0 or later):

```sh
npx loadoutui@latest apply <code> --yes
```

It writes `loadout.css` and `loadout.tsx` beside the main style sheet and sets the `<html>` attributes. Put
the `Loadout` component from `loadout.tsx` around the app. Don't edit those two files, because the next
code replaces them. Without `--yes` the command shows its changes and waits for an answer.

## Ship only one theme

Replace `loadoutui/styles.css` with the core and the theme you use:

```css
@import "tailwindcss";
@import "loadoutui/core.css";
@import "loadoutui/themes/terminal.css";
@import "loadoutui/fonts/terminal.css";
```

Without Basic there is no look by default, so `data-theme` must be set.

## Let people pick a look

- `setLook({ theme, palette, mode })` changes the page and remembers it in the browser. What you leave out
  stays the same, except that a new theme starts with its first palette.
- `useLook()` returns the current `{ theme, palette, mode }`.
- `themes` from `loadoutui/themes` lists every theme with its palettes.
- `restoreLook(fallback?)` brings the saved look back. Call it once in the browser, before the first render.
- `setLook` doesn't load fonts, so import the font file of every theme you offer.

```tsx
import { Select } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { setLook, useLook } from "@/hooks/use-look";
import { themes } from "loadoutui/themes";

export function LookPicker() {
  const { theme, palette, mode } = useLook();
  const palettes = themes.find(({ id }) => id === theme)?.palettes ?? [];
  return (
    <>
      <Select
        aria-label="Theme"
        items={themes.map(({ id, label }) => ({ value: id, label }))}
        value={theme}
        onValueChange={(theme) => setLook({ theme })}
      />
      <Select
        aria-label="Palette"
        items={palettes.map(({ id, label }) => ({ value: id, label }))}
        value={palette}
        onValueChange={(palette) => setLook({ palette })}
      />
      <Switch
        checked={mode === "dark"}
        onCheckedChange={(dark) => setLook({ mode: dark ? "dark" : "light" })}
      >
        Dark mode
      </Switch>
    </>
  );
}
```

If the page shows the wrong colours for a moment while it loads, put this script in `<head>`:

```html
<script>
  try {
    Object.assign(
      document.documentElement.dataset,
      JSON.parse(localStorage.getItem("loadoutui-look") || "{}"),
    );
  } catch {}
</script>
```

## Theme classes for your own layout

| For                 | Classes                                                                                    |
| ------------------- | ------------------------------------------------------------------------------------------ |
| The page            | `bg-background text-foreground`                                                            |
| A box on the page   | `bg-surface text-surface-foreground border-theme border-border rounded-theme shadow-theme` |
| Quiet areas or text | `bg-muted`, `text-muted-foreground`                                                        |
| The main colour     | `bg-primary text-primary-foreground`                                                       |
| A second colour     | `bg-secondary text-secondary-foreground`                                                   |
| Danger              | `bg-destructive text-destructive-foreground`, or `text-destructive-text` for text          |
| Fonts               | `font-body`, `font-display` for titles, `font-control` for text on controls                |
| Smaller corners     | `rounded-theme-sm`, `rounded-theme-xs`                                                     |
| Keyboard focus      | `focus-ring`                                                                               |

Use each `-foreground` colour on its own background. The themes are tested for contrast in those pairs.
Use `text-primary` for text only after you check its contrast.

## Change colours, corners or fonts

Every theme sets the same `--ui-*` variables. Set the ones you want in your CSS, after the imports, with the
theme's selector:

```css
[data-theme="basic"] {
  --ui-radius: 2px;
}

[data-theme="basic"][data-palette="brand"] {
  --ui-primary: #7c3aed;
  --ui-primary-foreground: #ffffff;
  --ui-primary-hover: #6d28d9;
  --ui-ring: #7c3aed;
}
```

Set colours for the other mode in a rule that ends with `[data-mode="dark"]` or `[data-mode="light"]`. Text
needs a contrast of at least 4.5 to 1 on its background.

`setLook` and `restoreLook` only know the themes and palettes that come with the package. For your own theme
or palette, set the attributes yourself.

For a whole new theme, copy `node_modules/loadoutui/dist/styles/themes/basic.css`, change its selector and
keep every variable.
