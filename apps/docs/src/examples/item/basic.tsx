import { Button } from "@/components/ui/button";
import { Item, ItemList } from "@/components/ui/item";
import { FileText, Image, Music } from "lucide-react";

export default function BasicExample() {
  return (
    <ItemList aria-label="Files" divided className="w-full max-w-md">
      <Item
        media={<FileText />}
        title="Contract"
        description="Signed 2 days ago"
        action={
          <Button size="sm" variant="secondary">
            Open
          </Button>
        }
      />
      <Item
        media={<Image />}
        title="Team photo"
        description="Added by Grace"
        action={
          <Button size="sm" variant="secondary">
            Open
          </Button>
        }
      />
      <Item
        media={<Music />}
        title="Jingle"
        description="12 seconds"
        action={
          <Button size="sm" variant="secondary">
            Open
          </Button>
        }
      />
    </ItemList>
  );
}
