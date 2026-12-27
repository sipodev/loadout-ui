import { useState } from "react";
import { Select } from "component-library";
import { themes, type ThemeId } from "component-library/themes";

function savedThemeId(): ThemeId {
  const saved = document.documentElement.dataset.theme;
  return themes.find((theme) => theme.id === saved)?.id ?? themes[0].id;
}

function applyLook(theme: ThemeId, palette: string) {
  Object.assign(document.documentElement.dataset, { theme, palette });
  try {
    localStorage.setItem("look", JSON.stringify({ theme, palette }));
  } catch {
    // Storage can be turned off. The look then lasts until the page reloads.
  }
}

const option =
  "relative inline-flex min-h-8 cursor-pointer items-center gap-2 rounded-theme-sm px-2 text-sm hover:bg-muted has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-ring";

/** The theme as a radio group, then a select with the palettes that theme has. */
export function LookPicker() {
  const [themeId, setThemeId] = useState(savedThemeId);
  const theme = themes.find((candidate) => candidate.id === themeId) ?? themes[0];
  const [palette, setPalette] = useState(
    () => document.documentElement.dataset.palette ?? theme.palettes[0].id,
  );

  function pick(nextTheme: ThemeId, nextPalette: string) {
    applyLook(nextTheme, nextPalette);
    setThemeId(nextTheme);
    setPalette(nextPalette);
  }

  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      <fieldset className="flex flex-wrap gap-1">
        <legend className="sr-only">Theme</legend>
        {themes.map(({ id, label, palettes }) => (
          <label
            key={id}
            className={`${option} has-checked:bg-primary has-checked:text-primary-foreground`}
          >
            <input
              type="radio"
              name="theme"
              className="absolute inset-0 cursor-pointer opacity-0"
              checked={id === themeId}
              onChange={() => pick(id, palettes[0].id)}
            />
            {label}
          </label>
        ))}
      </fieldset>
      <Select
        aria-label="Palette"
        className="h-9 w-40 text-sm"
        value={palette}
        onValueChange={(nextPalette) => pick(themeId, nextPalette)}
        items={theme.palettes.map(({ id, label }) => ({
          value: id,
          label: (
            <span className="flex items-center gap-2">
              <Swatch theme={themeId} palette={id} />
              {label}
            </span>
          ),
        }))}
      />
    </div>
  );
}

/** Sets its own theme and palette, so it shows that palette's colours whatever the page uses. */
function Swatch({ theme, palette }: { theme: ThemeId; palette: string }) {
  return (
    <span
      aria-hidden="true"
      data-theme={theme}
      data-palette={palette}
      className="size-5 shrink-0 border border-foreground bg-background p-0.75"
    >
      <span className="block size-full bg-primary" />
    </span>
  );
}
