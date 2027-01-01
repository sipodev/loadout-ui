import { themes } from "loadoutui/themes";

import { Select } from "./components/ui/select";
import { Switch } from "./components/ui/switch";
import { setLook, useLook } from "./hooks/use-look";

export function LookPicker() {
  const { theme, palette, mode } = useLook();
  const palettes = themes.find(({ id }) => id === theme)?.palettes ?? [];

  return (
    <div className="flex flex-wrap items-center gap-3">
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
        onValueChange={(nextPalette) => setLook({ palette: nextPalette })}
      />
      <Switch
        className="self-center"
        checked={mode === "dark"}
        onCheckedChange={(dark) => setLook({ mode: dark ? "dark" : "light" })}
      >
        Dark mode
      </Switch>
    </div>
  );
}
