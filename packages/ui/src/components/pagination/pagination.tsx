import type { ComponentProps, ReactElement, ReactNode } from "react";

import { cn } from "../../lib/cn";
import { Button, ButtonLink } from "../button/button";
import { Icon } from "../icon/icon";
import { pageList } from "./page-list";

export interface PaginationProps extends Omit<ComponentProps<"nav">, "onChange"> {
  /** The page that shows now. The first page is 1. */
  page: number;
  /** How many pages there are. */
  pageCount: number;
  /** Called with the page someone picked. */
  onPageChange?: (page: number) => void;
  /** Makes the pages links to these addresses, which people can share and open in a new tab. */
  href?: (page: number) => string;
  /** Makes the pages a router's links, such as `<Link to="?page=2" />`. */
  render?: (page: number) => ReactElement;
  /** How many pages show on each side of the current one. Defaults to 1. */
  siblings?: number;
  /** Words in another language. */
  labels?: {
    previous?: string;
    next?: string;
    page?: (page: number) => string;
  };
}

/** Moves between the pages of a long list. */
export function Pagination({
  page,
  pageCount,
  onPageChange,
  href,
  render,
  siblings = 1,
  labels: {
    previous = "Previous page",
    next = "Next page",
    page: pageLabel = (number: number) => `Page ${number}`,
  } = {},
  className,
  ...props
}: PaginationProps): ReactElement {
  const control = (target: number, label: string, content: ReactNode) => {
    const isCurrent = target === page;
    const shared = {
      "aria-label": label,
      "aria-current": isCurrent ? ("page" as const) : undefined,
      size: "sm" as const,
      variant: isCurrent ? ("primary" as const) : ("ghost" as const),
      className: "min-w-8 px-2 tabular-nums",
      children: content,
    };
    const isOut = target < 1 || target > pageCount;
    if (!isOut && (href || render))
      return (
        <ButtonLink
          {...shared}
          {...(href && { href: href(target) })}
          {...(render && { render: render(target) })}
          onClick={() => onPageChange?.(target)}
        />
      );
    return (
      <Button
        {...shared}
        disabled={isOut}
        // Otherwise a keyboard loses its place on reaching the first or last page.
        focusableWhenDisabled
        onClick={() => {
          if (!isCurrent) onPageChange?.(target);
        }}
      />
    );
  };

  return (
    <nav aria-label="Pagination" {...props} className={cn("font-body", className)}>
      <ul className="flex flex-wrap items-center gap-1">
        <li>
          {control(page - 1, previous, <Icon name="chevronDown" className="size-4 rotate-90" />)}
        </li>
        {pageList(page, pageCount, siblings).map((entry) => (
          <li key={entry}>
            {typeof entry === "number" ? (
              control(entry, pageLabel(entry), entry)
            ) : (
              <span aria-hidden="true" className="flex min-w-8 justify-center">
                …
              </span>
            )}
          </li>
        ))}
        <li>
          {control(page + 1, next, <Icon name="chevronDown" className="size-4 -rotate-90" />)}
        </li>
      </ul>
    </nav>
  );
}
