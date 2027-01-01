import { type ComponentProps, createContext, type ReactElement, type ReactNode, use } from "react";
import { useRender } from "@base-ui/react/use-render";

import { cn } from "../../../lib/utils";

const InListContext = createContext(false);

export interface ItemProps extends Omit<ComponentProps<"div">, "title" | "children"> {
  title: ReactNode;
  /** One or two lines about it. */
  description?: ReactNode;
  /** An icon or a picture before the text. An icon gets a box around it. */
  media?: ReactNode;
  /** What people can do with it, such as a Button, a Switch or a Menu. */
  action?: ReactNode;
  /** Makes the whole item a link to this address. */
  href?: string;
  /** Makes the whole item a router's link, such as `<Link to="/team" />`. */
  render?: ReactElement;
  /** Defaults to "plain", which has no box of its own. */
  variant?: "plain" | "outline";
}

/** One thing in a few words, with room for a picture and an action. */
export function Item({
  title,
  description,
  media,
  action,
  href,
  render,
  variant = "plain",
  className,
  ...props
}: ItemProps): ReactElement {
  const isLink = href !== undefined || render !== undefined;
  const heading = useRender({
    defaultTagName: "a",
    render,
    enabled: isLink,
    props: {
      ...(href !== undefined && { href }),
      "data-item-link": "",
      children: title,
      className: "rounded-theme-sm focus-ring after:absolute after:inset-0",
    },
  });
  const Root = use(InListContext) ? "li" : "div";
  return (
    <Root
      {...(props as ComponentProps<"li"> & ComponentProps<"div">)}
      className={cn(
        "relative flex items-center gap-3 rounded-theme p-3 font-body text-base",
        variant === "outline" &&
          "border-theme border-solid border-border bg-surface text-surface-foreground",
        isLink && "has-[[data-item-link]:hover]:bg-muted",
        className,
      )}
    >
      {media && (
        <div className="flex shrink-0 overflow-hidden rounded-theme-sm has-[>svg]:size-10 has-[>svg]:items-center has-[>svg]:justify-center has-[>svg]:bg-muted [&>img]:size-10 [&>img]:object-cover [&>svg:not([class*='size-'])]:size-5">
          {media}
        </div>
      )}
      <div className="min-w-0 grow">
        <p className="font-medium wrap-anywhere">
          {/* The link is the title, and covers the item. So an action stays outside of it. */}
          {isLink ? heading : title}
        </p>
        {description && (
          <p className="text-sm wrap-anywhere text-muted-foreground">{description}</p>
        )}
      </div>
      {action && <div className="relative flex shrink-0 items-center gap-2">{action}</div>}
    </Root>
  );
}

export interface ItemListProps extends ComponentProps<"ul"> {
  /** Draws a line between the items. */
  divided?: boolean;
}

/** A list of Items. Screen readers then say how many there are. */
export function ItemList({ divided = false, className, ...props }: ItemListProps): ReactElement {
  return (
    <InListContext value>
      <ul
        // Safari drops the role of a list without bullets.
        // oxlint-disable-next-line jsx-a11y/no-redundant-roles
        role="list"
        {...props}
        className={cn(
          "flex flex-col",
          divided
            ? "*:not-last:rounded-none *:not-last:border-b *:not-last:border-solid *:not-last:border-border"
            : "gap-2",
          className,
        )}
      />
    </InListContext>
  );
}
