import { themes } from "loadoutui/themes";

import { Button } from "@/components/ui/button";
import {
  Menu,
  MenuCheckboxItem,
  MenuContent,
  MenuGroup,
  MenuSeparator,
  MenuTrigger,
} from "@/components/ui/menu";
import { setLook, useLook } from "@/hooks/use-look";

/** Lets visitors pick a theme, a palette, and light or dark. The page remembers it. */
export function ThemeMenu() {
  const look = useLook();
  const palettes = themes.find(({ id }) => id === look.theme)?.palettes ?? [];

  return (
    <Menu>
      <MenuTrigger render={<Button variant="secondary" size="sm" />}>Theme</MenuTrigger>
      <MenuContent align="end">
        <MenuGroup label="Theme">
          {themes.map(({ id, label }) => (
            <MenuCheckboxItem
              key={id}
              checked={id === look.theme}
              onCheckedChange={() => setLook({ theme: id })}
            >
              {label}
            </MenuCheckboxItem>
          ))}
        </MenuGroup>
        <MenuSeparator />
        <MenuGroup label="Palette">
          {palettes.map(({ id, label }) => (
            <MenuCheckboxItem
              key={id}
              checked={id === look.palette}
              onCheckedChange={() => setLook({ palette: id })}
            >
              {label}
            </MenuCheckboxItem>
          ))}
        </MenuGroup>
        <MenuSeparator />
        <MenuCheckboxItem
          checked={look.mode === "dark"}
          onCheckedChange={(dark) => setLook({ mode: dark ? "dark" : "light" })}
        >
          Dark
        </MenuCheckboxItem>
      </MenuContent>
    </Menu>
  );
}
