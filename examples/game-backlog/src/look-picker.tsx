import { useState } from "react";
import { Select } from "loadoutui";
import { themes, type ThemeId } from "loadoutui/themes";

export function LookPicker() {
  const { dataset } = document.documentElement;
  const [themeId, setThemeId] = useState<ThemeId>(
    () => themes.find(({ id }) => id === dataset.theme)?.id ?? "basic",
  );
  const theme = themes.find(({ id }) => id === themeId) ?? themes[0];
  const [palette, setPalette] = useState<string>(() => dataset.palette ?? theme.palettes[0].id);

  function pick(nextTheme: ThemeId, nextPalette: string) {
    const look = { theme: nextTheme, palette: nextPalette };
    Object.assign(document.documentElement.dataset, look);
    setThemeId(nextTheme);
    setPalette(nextPalette);
    try {
      localStorage.setItem("look", JSON.stringify(look));
    } catch {
      // Storage can be turned off. The look then lasts until the page reloads.
    }
  }

  return (
    <div className="flex gap-3">
      <Select
        aria-label="Theme"
        className="w-36"
        items={themes.map(({ id, label }) => ({ value: id, label }))}
        value={themeId}
        onValueChange={(id) =>
          pick(id, themes.find((candidate) => candidate.id === id)?.palettes[0].id ?? "")
        }
      />
      <Select
        aria-label="Palette"
        className="w-36"
        items={theme.palettes.map(({ id, label }) => ({ value: id, label }))}
        value={palette}
        onValueChange={(id) => pick(themeId, id)}
      />
    </div>
  );
}
