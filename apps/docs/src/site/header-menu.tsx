import type { ReactNode } from "react";
import { IconButton } from "@/components/ui/button";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Menu, X } from "lucide-react";

/** Holds what a header has no room for, behind one button. For screens below `lg`. */
export function HeaderMenu({
  open,
  onOpenChange,
  children,
}: {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children: ReactNode;
}) {
  return (
    <Popover open={open} onOpenChange={onOpenChange}>
      <PopoverTrigger
        render={
          <IconButton variant="secondary" size="sm" aria-label="Menu" className="size-9 lg:hidden">
            {open ? <X /> : <Menu />}
          </IconButton>
        }
      />
      <PopoverContent
        align="end"
        aria-label="Menu"
        className="flex w-80 flex-col gap-4 p-3 lg:hidden"
      >
        {children}
      </PopoverContent>
    </Popover>
  );
}
