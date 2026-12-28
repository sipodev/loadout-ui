import { Select, setLook, useLook } from "loadoutui";
import { themes } from "loadoutui/themes";

export function LookPicker() {
  const { theme, palette } = useLook();
  const palettes = themes.find(({ id }) => id === theme)?.palettes ?? [];

  return (
    <div className="flex gap-3">
      <Select
        aria-label="Theme"
        className="w-36"
        items={themes.map(({ id, label }) => ({ value: id, label }))}
        value={theme}
        onValueChange={(nextTheme) => setLook({ theme: nextTheme })}
      />
      <Select
        aria-label="Palette"
        className="w-36"
        items={palettes.map(({ id, label }) => ({ value: id, label }))}
        value={palette}
        onValueChange={(nextPalette) => setLook({ theme, palette: nextPalette })}
      />
    </div>
  );
}
