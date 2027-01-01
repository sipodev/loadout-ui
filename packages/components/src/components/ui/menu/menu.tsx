import type { ComponentProps, ReactElement, ReactNode } from "react";
import { Menu as BaseMenu } from "@base-ui/react/menu";

import { cn } from "../../../lib/utils";
import { listPopup, listPopupItem } from "../../../lib/styles";
import { Icon } from "../icon";

export type MenuProps = ComponentProps<typeof BaseMenu.Root>;

/** Holds the trigger and the content. Renders nothing itself. */
export function Menu(props: MenuProps): ReactElement {
  return <BaseMenu.Root {...props} />;
}

/** Opens the menu. Give it a look with `render={<Button />}`. */
export function MenuTrigger(props: ComponentProps<typeof BaseMenu.Trigger>): ReactElement {
  return <BaseMenu.Trigger {...props} />;
}

export interface MenuContentProps extends Omit<ComponentProps<typeof BaseMenu.Popup>, "className"> {
  /** The side of the trigger it opens on, if there is room. Defaults to "bottom". */
  side?: "top" | "right" | "bottom" | "left";
  /** The edge of the trigger it lines up with. Defaults to "start". */
  align?: "start" | "center" | "end";
  className?: string;
}

/** The list that opens. */
export function MenuContent({
  side = "bottom",
  align = "start",
  className,
  ...props
}: MenuContentProps): ReactElement {
  return (
    <BaseMenu.Portal>
      <BaseMenu.Positioner side={side} align={align} sideOffset={4} className="z-50">
        <BaseMenu.Popup {...props} className={cn(listPopup, "min-w-44", className)} />
      </BaseMenu.Positioner>
    </BaseMenu.Portal>
  );
}

const itemStyles = cn(listPopupItem, "justify-start gap-2");

export interface MenuItemProps extends Omit<ComponentProps<typeof BaseMenu.Item>, "className"> {
  /** Marks an action that removes something. */
  destructive?: boolean;
  className?: string;
}

/** An action. Run it from `onClick`. */
export function MenuItem({
  destructive = false,
  className,
  ...props
}: MenuItemProps): ReactElement {
  return (
    <BaseMenu.Item
      {...props}
      className={cn(
        itemStyles,
        destructive &&
          "text-destructive-text data-highlighted:bg-destructive data-highlighted:text-destructive-foreground",
        className,
      )}
    />
  );
}

export interface MenuLinkItemProps extends Omit<
  ComponentProps<typeof BaseMenu.LinkItem>,
  "className"
> {
  className?: string;
}

/** A link to another page. For a router's link, use `render={<Link to="/settings" />}`. */
export function MenuLinkItem({ className, ...props }: MenuLinkItemProps): ReactElement {
  return <BaseMenu.LinkItem closeOnClick {...props} className={cn(itemStyles, className)} />;
}

export interface MenuCheckboxItemProps extends Omit<
  ComponentProps<typeof BaseMenu.CheckboxItem>,
  "className"
> {
  className?: string;
}

/** Turns something on or off, and keeps the menu open. */
export function MenuCheckboxItem({
  className,
  children,
  ...props
}: MenuCheckboxItemProps): ReactElement {
  return (
    <BaseMenu.CheckboxItem {...props} className={cn(itemStyles, className)}>
      <span className="size-4 shrink-0">
        <BaseMenu.CheckboxItemIndicator>
          <Icon name="check" className="size-4" />
        </BaseMenu.CheckboxItemIndicator>
      </span>
      {children}
    </BaseMenu.CheckboxItem>
  );
}

export interface MenuGroupProps extends ComponentProps<"div"> {
  /** Names the group, above its items. */
  label: ReactNode;
}

/** Items that belong together, under a label. */
export function MenuGroup({ label, children, ...props }: MenuGroupProps): ReactElement {
  return (
    <BaseMenu.Group {...props}>
      <BaseMenu.GroupLabel className="px-2 py-1 text-sm text-muted-foreground">
        {label}
      </BaseMenu.GroupLabel>
      {children}
    </BaseMenu.Group>
  );
}

/** A line between items. */
export function MenuSeparator(): ReactElement {
  return <BaseMenu.Separator className="-mx-1 my-1 border-t-theme border-solid border-border" />;
}
