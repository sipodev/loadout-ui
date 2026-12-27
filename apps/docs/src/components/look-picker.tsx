import { useState } from "react";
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

/** Two radio groups: the theme, then the palettes that theme has. */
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
    <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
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
      <fieldset className="flex flex-wrap gap-1">
        <legend className="sr-only">Palette</legend>
        {theme.palettes.map(({ id, label }) => (
          <label key={id} title={label} className={`${option} has-checked:bg-muted`}>
            <input
              type="radio"
              name="palette"
              className="absolute inset-0 cursor-pointer opacity-0"
              checked={id === palette}
              onChange={() => pick(themeId, id)}
            />
            {/* The swatch sets its own theme and palette, so it shows that palette's colours. */}
            <span
              aria-hidden="true"
              data-theme={themeId}
              data-palette={id}
              className="size-5 border border-foreground bg-background p-0.75"
            >
              <span className="block size-full bg-primary" />
            </span>
            <span className={id === palette ? "" : "sr-only"}>{label}</span>
          </label>
        ))}
      </fieldset>
    </div>
  );
}
