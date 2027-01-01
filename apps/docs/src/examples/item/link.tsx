import { Item, ItemList } from "@/components/ui/item";
import { Box, ChevronRight, Palette } from "lucide-react";
import { Link } from "react-router";

export default function LinkExample() {
  return (
    <ItemList className="w-full max-w-md">
      <Item
        variant="outline"
        media={<Palette />}
        title="Theming"
        description="Colours, fonts and dark mode"
        render={<Link to="/docs/theming" />}
        action={<ChevronRight className="size-4" />}
      />
      <Item
        variant="outline"
        media={<Box />}
        title="Icons"
        description="Use the package you like"
        render={<Link to="/docs/icons" />}
        action={<ChevronRight className="size-4" />}
      />
    </ItemList>
  );
}
