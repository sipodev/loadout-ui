import { Button } from "loadoutui";
import { Download, Plus, Trash2 } from "lucide-react";

export default function IconsExample() {
  return (
    <>
      <Button>
        <Plus />
        Create project
      </Button>
      <Button variant="secondary">
        <Download />
        Download
      </Button>
      <Button variant="destructive">
        <Trash2 />
        Delete
      </Button>
    </>
  );
}
