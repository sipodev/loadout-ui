import { IconButton } from "@/components/ui/button";
import { Tooltip } from "@/components/ui/tooltip";
import { Plus } from "lucide-react";

export default function IconButtonExample() {
  return (
    <Tooltip content="Add a task">
      <IconButton aria-label="Add a task">
        <Plus />
      </IconButton>
    </Tooltip>
  );
}
