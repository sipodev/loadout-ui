import { IconButton } from "@/components/ui/button";
import { Menu, MenuContent, MenuItem, MenuSeparator, MenuTrigger } from "@/components/ui/menu";
import { Copy, Ellipsis, FolderInput, Pencil, Trash2 } from "lucide-react";

export default function IconsExample() {
  return (
    <Menu>
      <MenuTrigger
        render={
          <IconButton variant="secondary" aria-label="Task actions">
            <Ellipsis />
          </IconButton>
        }
      />
      <MenuContent>
        <MenuItem>
          <Pencil />
          Rename
        </MenuItem>
        <MenuItem>
          <Copy />
          Duplicate
        </MenuItem>
        <MenuItem>
          <FolderInput />
          Move to folder
        </MenuItem>
        <MenuSeparator />
        <MenuItem destructive>
          <Trash2 />
          Delete
        </MenuItem>
      </MenuContent>
    </Menu>
  );
}
