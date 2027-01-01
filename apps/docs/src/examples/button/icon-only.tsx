import { IconButton } from "@/components/ui/button";
import { Pencil, Plus, Settings, Trash2 } from "lucide-react";

export default function IconOnlyExample() {
  return (
    <>
      <IconButton aria-label="Create project">
        <Plus />
      </IconButton>
      <IconButton aria-label="Edit" variant="secondary">
        <Pencil />
      </IconButton>
      <IconButton aria-label="Settings" variant="ghost">
        <Settings />
      </IconButton>
      <IconButton aria-label="Delete" variant="destructive" size="sm">
        <Trash2 />
      </IconButton>
    </>
  );
}
