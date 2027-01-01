import type { ComponentProps, ReactElement } from "react";
import { Tabs as BaseTabs } from "@base-ui/react/tabs";

import { cn } from "../../../lib/utils";
import { iconSize } from "../../../lib/styles";

export interface TabsProps extends Omit<ComponentProps<typeof BaseTabs.Root>, "className"> {
  className?: string;
}

/** Holds a TabsList and one TabsPanel for each tab. */
export function Tabs({ className, ...props }: TabsProps): ReactElement {
  return <BaseTabs.Root {...props} className={cn("flex flex-col gap-4 font-body", className)} />;
}

export interface TabsListProps extends Omit<ComponentProps<typeof BaseTabs.List>, "className"> {
  className?: string;
}

export function TabsList({ className, children, ...props }: TabsListProps): ReactElement {
  return (
    <BaseTabs.List
      {...props}
      className={cn(
        "relative flex overflow-x-auto border-b-theme border-solid border-border",
        className,
      )}
    >
      {children}
      <BaseTabs.Indicator className="absolute bottom-0 left-(--active-tab-left) h-[max(2px,var(--ui-border-width))] w-(--active-tab-width) bg-ring transition-[left,width] duration-(--ui-motion-duration) motion-reduce:transition-none" />
    </BaseTabs.List>
  );
}

export interface TabProps extends Omit<ComponentProps<typeof BaseTabs.Tab>, "className"> {
  className?: string;
}

export function Tab({ className, ...props }: TabProps): ReactElement {
  return (
    <BaseTabs.Tab
      {...props}
      className={cn(
        "inline-flex h-10 shrink-0 cursor-pointer items-center gap-2 px-4 font-control text-control-sm font-(weight:--ui-control-weight) tracking-(--ui-control-tracking) whitespace-nowrap text-muted-foreground select-none",
        "focus-ring -outline-offset-2 not-data-disabled:hover:text-inherit data-active:text-inherit",
        "data-disabled:cursor-not-allowed data-disabled:opacity-50",
        iconSize,
        className,
      )}
    />
  );
}

export interface TabsPanelProps extends Omit<ComponentProps<typeof BaseTabs.Panel>, "className"> {
  className?: string;
}

export function TabsPanel({ className, ...props }: TabsPanelProps): ReactElement {
  return <BaseTabs.Panel {...props} className={cn("focus-ring", className)} />;
}
