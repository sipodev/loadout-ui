import { Select, setLook, Switch, useLook } from "loadoutui";
import { type Mode, themes, type ThemeId } from "loadoutui/themes";

import { MoonIcon } from "./icons";

const select = "h-9 min-w-0 flex-1 text-sm sm:w-40 sm:flex-none";

/** Selects for the theme and its palettes, and a switch for dark mode. */
export function LookPicker() {
  const { theme: themeId, palette: paletteId, mode } = useLook();
  const theme = themes.find(({ id }) => id === themeId) ?? themes[0];

  return (
    <>
      {/* On phones the selects get the second row of the header, below the logo and the switch. */}
      <div className="order-last flex w-full gap-3 sm:order-none sm:w-auto">
        <Select
          aria-label="Theme"
          className={select}
          value={themeId}
          onValueChange={(nextTheme) => setLook({ theme: nextTheme })}
          items={themes.map(({ id, label, palettes }) => ({
            value: id,
            label: <LookLabel theme={id} palette={palettes[0].id} mode={mode} label={label} />,
          }))}
        />
        <Select
          aria-label="Palette"
          className={select}
          value={paletteId}
          onValueChange={(palette) => setLook({ palette })}
          items={theme.palettes.map(({ id, label }) => ({
            value: id,
            label: <LookLabel theme={themeId} palette={id} mode={mode} label={label} />,
          }))}
        />
      </div>
      <Switch
        className="items-center self-center"
        checked={mode === "dark"}
        onCheckedChange={(dark) => setLook({ mode: dark ? "dark" : "light" })}
      >
        <MoonIcon className="size-4" />
        <span className="sr-only">Dark mode</span>
      </Switch>
    </>
  );
}

/** A name beside a swatch, which sets its own look to show those colours whatever the page uses. */
function LookLabel({
  label,
  theme,
  palette,
  mode,
}: {
  label: string;
  theme: ThemeId;
  palette: string;
  mode: Mode;
}) {
  return (
    <span className="flex items-center gap-2">
      <span
        aria-hidden="true"
        data-theme={theme}
        data-palette={palette}
        data-mode={mode}
        className="size-5 shrink-0 border border-foreground bg-background p-0.75"
      >
        <span className="block size-full bg-primary" />
      </span>
      <span className="truncate">{label}</span>
    </span>
  );
}
